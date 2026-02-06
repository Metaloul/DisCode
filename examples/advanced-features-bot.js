import { config } from 'dotenv';
import {
    createBot,
    Permissions,
    combinePermissions
} from '../index.js';

config();

const bot = createBot({
    token: process.env.DISCORD_TOKEN,
    guildId: process.env.GUILD_ID
});

bot.command('admin-only')
    .description('Command only for administrators')
    .setDefaultMemberPermissions(Permissions.Administrator)
    .setDMPermission(false)
    .onExecute(async (interaction) => {
        await interaction.reply('You have administrator permission!');
    });

bot.command('moderator')
    .description('Command for moderators')
    .setDefaultMemberPermissions(
        combinePermissions(
            Permissions.ManageMessages,
            Permissions.KickMembers,
            Permissions.BanMembers
        )
    )
    .onExecute(async (interaction) => {
        await interaction.reply('Moderator command executed!');
    });

bot.command('nsfw-command')
    .description('NSFW command')
    .setNSFW(true)
    .onExecute(async (interaction) => {
        await interaction.reply('This is an NSFW command!');
    });

bot.userCommand('User Info')
    .onExecute(async (interaction) => {
        const user = interaction.targetUser;
        await interaction.reply({
            content: `**User Info**\nUsername: ${user.username}\nID: ${user.id}\nCreated: ${user.createdAt.toDateString()}`,
            ephemeral: true
        });
    });

bot.userCommand('Avatar')
    .onExecute(async (interaction) => {
        const user = interaction.targetUser;
        await interaction.reply({
            content: `${user.username}'s avatar:`,
            embeds: [{
                image: { url: user.displayAvatarURL({ size: 512 }) },
                color: 0x5865F2
            }],
            ephemeral: true
        });
    });

bot.messageCommand('Message Info')
    .onExecute(async (interaction) => {
        const message = interaction.targetMessage;
        await interaction.reply({
            content: `**Message Info**\nAuthor: ${message.author.username}\nCreated: ${message.createdAt.toDateString()}\nLength: ${message.content.length} chars`,
            ephemeral: true
        });
    });

bot.messageCommand('Quote Message')
    .onExecute(async (interaction) => {
        const message = interaction.targetMessage;
        await interaction.reply({
            content: `> ${message.content}\n— ${message.author}`,
        });
    });

bot.onMessageCreate((message) => {
    if (message.author.bot) return;
    if (message.content.toLowerCase() === '!ping') {
        message.reply('Pong! 🏓');
    }
});

bot.onGuildMemberAdd((member) => {
    console.log(`👋 ${member.user.tag} joined the server!`);
});

bot.onGuildMemberRemove((member) => {
    console.log(`👋 ${member.user.tag} left the server!`);
});

bot.onVoiceStateUpdate((oldState, newState) => {
    if (!oldState.channel && newState.channel) {
        console.log(`🎤 ${newState.member.user.tag} joined ${newState.channel.name}`);
    } else if (oldState.channel && !newState.channel) {
        console.log(`🎤 ${oldState.member.user.tag} left ${oldState.channel.name}`);
    }
});

bot.onMessageReactionAdd((reaction, user) => {
    console.log(`👍 ${user.tag} reacted with ${reaction.emoji.name}`);
});

bot.onReady((client) => {
    console.log(`✨ Advanced features bot ready! ${client.user.tag}`);
    console.log(`📊 Supporting ${client.guilds.cache.size} guilds`);
});

bot.start().catch(console.error);
