import { config } from 'dotenv';
import {
    createBot,
    Container,
    Section,
    TextDisplay,
    Button,
    Separator,
    Thumbnail
} from '../index.js';

config();

const bot = createBot({
    token: process.env.DISCORD_TOKEN,
    guildId: process.env.GUILD_ID
});

// Store active giveaways in memory
// Map<messageId, { prize, endTime, winnersCount, participants: Set<userId>, ended: boolean, channelId: string }>
const giveaways = new Map();

function parseDuration(duration) {
    const regex = /(\d+)([dhms])/;
    const match = duration.match(regex);
    if (!match) return null;
    const value = parseInt(match[1]);
    const unit = match[2];
    switch (unit) {
        case 's': return value * 1000;
        case 'm': return value * 60 * 1000;
        case 'h': return value * 60 * 60 * 1000;
        case 'd': return value * 24 * 60 * 60 * 1000;
        default: return null;
    }
}

bot.command('giveaway')
    .description('Manage giveaways')
    .subcommand('create', 'Start a new giveaway', (sub) => {
        sub.stringParam('prize', 'What to give away', true);
        sub.stringParam('duration', 'Duration (e.g. 10s, 1m, 1h)', true);
        sub.integerParam('winners', 'Number of winners', false).minValue(1);
    })
    .subcommand('end', 'End a giveaway immediately', (sub) => {
        sub.stringParam('id', 'Giveaway message ID', true);
    })
    .subcommand('reroll', 'Reroll a winner for a giveaway', (sub) => {
        sub.stringParam('id', 'Giveaway message ID', true);
    })
    .onExecute(async (interaction) => {
        const sub = interaction.options.getSubcommand();

        if (sub === 'create') {
            const prize = interaction.options.getString('prize');
            const durationStr = interaction.options.getString('duration');
            const winnersCount = interaction.options.getInteger('winners') || 1;

            const durationMs = parseDuration(durationStr);
            if (!durationMs) {
                return interaction.reply({ content: '❌ Invalid duration format. Use 10s, 1m, 1h, 1d.', flags: 64 });
            }

            const endTime = Date.now() + durationMs;
            const endTimestamp = Math.floor(endTime / 1000); // Seconds for Discord timestamp

            const container = new Container()
                .accentColor('#FF4500') // Orange/Red for giveaway
                .addTextDisplay(new TextDisplay().content(`# 🎉 GIVEAWAY: ${prize}`))
                .addSeparator(new Separator())
                .addSection(
                    new Section()
                        .addTextDisplay(new TextDisplay().content(`**Prize:** ${prize}`))
                        .addTextDisplay(new TextDisplay().content(`**Winners:** ${winnersCount} • **Ends:** <t:${endTimestamp}:R>\n**Hosted by:** ${interaction.user}`))
                        .setButtonAccessory(
                            new Button()
                                .success()
                                .label('Participate')
                                .emoji('🎉')
                                .customId('join_giveaway')
                        )
                );

            const reply = await interaction.reply({ components: [container], fetchReply: true, flags: 1 << 15 });
            const messageId = reply.id;

            giveaways.set(messageId, {
                messageId,
                prize,
                endTime,
                winnersCount,
                hostId: interaction.user.id,
                channelId: interaction.channelId,
                participants: new Set(),
                ended: false
            });

            // Set timeout to automatically end the giveaway
            setTimeout(() => endGiveaway(messageId), durationMs);

        } else if (sub === 'end') {
            const id = interaction.options.getString('id');
            await endGiveaway(id, interaction);
        } else if (sub === 'reroll') {
            const id = interaction.options.getString('id');
            await rerollGiveaway(id, interaction);
        }
    });

bot.onButton('join_giveaway', async (interaction) => {
    const messageId = interaction.message.id;
    const giveaway = giveaways.get(messageId);

    if (!giveaway) {
        return interaction.reply({ content: '❌ This giveaway has ended or the data is lost (bot restart).', flags: 64 });
    }

    if (giveaway.ended) {
        return interaction.reply({ content: '❌ This giveaway has already ended.', flags: 64 });
    }

    if (giveaway.participants.has(interaction.user.id)) {
        giveaway.participants.delete(interaction.user.id);
        return interaction.reply({ content: '👋 You left the giveaway.', flags: 64 });
    } else {
        giveaway.participants.add(interaction.user.id);
        return interaction.reply({ content: '✅ You entered the giveaway!', flags: 64 });
    }
});

async function endGiveaway(messageId, interaction = null) {
    const giveaway = giveaways.get(messageId);
    if (!giveaway || giveaway.ended) {
        if (interaction) interaction.reply({ content: '❌ Giveaway not found or already ended.', flags: 64 });
        return;
    }

    giveaway.ended = true;
    const participants = Array.from(giveaway.participants);
    const winners = [];

    // Select winners
    if (participants.length <= giveaway.winnersCount) {
        winners.push(...participants);
    } else {
        // Shuffle and pick
        const pool = [...participants];
        for (let i = 0; i < giveaway.winnersCount; i++) {
            const randomIndex = Math.floor(Math.random() * pool.length);
            winners.push(pool[randomIndex]);
            pool.splice(randomIndex, 1);
        }
    }

    const winnerText = winners.length > 0
        ? winners.map(id => `<@${id}>`).join(', ')
        : 'No participants.';

    // Fetch channel to send announcement
    const client = bot.getClient();
    const channel = await client.channels.fetch(giveaway.channelId).catch(() => null);

    if (channel) {
        await channel.send(`🎉 **GIVEAWAY ENDED** 🎉\nPrize: **${giveaway.prize}**\nWinner(s): ${winnerText}`);

        // Update original message
        try {
            const originalMessage = await channel.messages.fetch(messageId).catch(() => null);
            if (originalMessage) {
                // Re-create container but with ended state
                const container = new Container()
                    .accentColor('#2f3136') // Grey for ended
                    .addTextDisplay(new TextDisplay().content(`# 🎊 GIVEAWAY ENDED: ${giveaway.prize}`))
                    .addSeparator(new Separator())
                    .addSection(
                        new Section()
                            .addTextDisplay(new TextDisplay().content(`**Winner(s):** ${winnerText}`))
                            .addTextDisplay(new TextDisplay().content(`~~Ended: <t:${Math.floor(giveaway.endTime / 1000)}:R>~~`))
                            .setButtonAccessory(
                                new Button()
                                    .secondary()
                                    .label('Ended')
                                    .customId('join_giveaway')
                                    .disabled(true)
                            )
                    );

                await originalMessage.edit({ components: [container] });
            }
        } catch (error) {
            console.error('Failed to update giveaway message:', error);
        }
    }

    if (interaction) {
        await interaction.reply({ content: '✅ Giveaway ended.', flags: 64 });
    }
}

async function rerollGiveaway(messageId, interaction) {
    const giveaway = giveaways.get(messageId);
    if (!giveaway) {
        return interaction.reply({ content: '❌ Giveaway data not found (memory cleared).', flags: 64 });
    }

    const participants = Array.from(giveaway.participants);
    if (participants.length === 0) {
        return interaction.reply({ content: '❌ No participants to reroll.', flags: 64 });
    }

    const winnerId = participants[Math.floor(Math.random() * participants.length)];
    await interaction.reply(`🎉 **REROLL** 🎉\nNew Winner: <@${winnerId}>!`);
}

bot.onReady((client) => {
    console.log(`🎉 Giveaway Bot ready! ${client.user.tag}`);
    console.log(`Invite link: https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=2147483648&scope=bot%20applications.commands`);
});

bot.start().catch(console.error);
