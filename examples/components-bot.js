import { config } from 'dotenv';
import {
    createBot,
    Embed,
    Button,
    ActionRow,
    StringSelect,
    UserSelect,
    Modal,
    TextInput
} from '../index.js';

config();

const bot = createBot({
    token: process.env.DISCORD_TOKEN,
    guildId: process.env.GUILD_ID
});

bot.command('embed')
    .description('Send a rich embed message')
    .onExecute(async (interaction) => {
        const embed = new Embed()
            .title('🎨 Beautiful Embed')
            .description('This is a rich embed with multiple features!')
            .color('#5865F2')
            .addField('Field 1', 'This is the first field', true)
            .addField('Field 2', 'This is the second field', true)
            .addField('Field 3', 'This is the third field', true)
            .footer('Footer text', 'https://cdn.discordapp.com/embed/avatars/0.png')
            .thumbnail('https://cdn.discordapp.com/embed/avatars/1.png')
            .image('https://cdn.discordapp.com/embed/avatars/2.png')
            .timestamp();

        await interaction.reply({ embeds: [embed] });
    });

bot.command('buttons')
    .description('Show different button styles')
    .onExecute(async (interaction) => {
        const row = new ActionRow()
            .addButton(new Button().primary().label('Primary').customId('btn_primary'))
            .addButton(new Button().secondary().label('Secondary').customId('btn_secondary'))
            .addButton(new Button().success().label('Success').customId('btn_success'))
            .addButton(new Button().danger().label('Danger').customId('btn_danger'))
            .addButton(new Button().link('https://discord.com').label('Link'));

        await interaction.reply({
            content: 'Click any button!',
            components: [row]
        });
    });

bot.onButton('btn_*', async (interaction) => {
    const style = interaction.customId.replace('btn_', '');
    await interaction.reply({
        content: `You clicked the **${style}** button!`,
        ephemeral: true
    });
});

bot.command('select')
    .description('Show a select menu')
    .onExecute(async (interaction) => {
        const select = new StringSelect()
            .customId('color_select')
            .placeholder('Choose your favorite color')
            .addOption('Red', 'red', 'The color of passion', '❤️')
            .addOption('Blue', 'blue', 'The color of the sky', '💙')
            .addOption('Green', 'green', 'The color of nature', '💚')
            .addOption('Yellow', 'yellow', 'The color of sunshine', '💛')
            .addOption('Purple', 'purple', 'The color of royalty', '💜');

        const row = new ActionRow().addSelectMenu(select);

        await interaction.reply({
            content: 'Pick your favorite color:',
            components: [row]
        });
    });

bot.onSelectMenu('color_select', async (interaction) => {
    const selected = interaction.values[0];
    await interaction.reply({
        content: `You selected: **${selected}**`,
        ephemeral: true
    });
});

bot.command('userselect')
    .description('Select a user from the server')
    .onExecute(async (interaction) => {
        const select = new UserSelect()
            .customId('user_picker')
            .placeholder('Select a user')
            .minValues(1)
            .maxValues(3);

        const row = new ActionRow().addSelectMenu(select);

        await interaction.reply({
            content: 'Select up to 3 users:',
            components: [row]
        });
    });

bot.onSelectMenu('user_picker', async (interaction) => {
    const users = interaction.values.map(id => `<@${id}>`).join(', ');
    await interaction.reply({
        content: `You selected: ${users}`,
        ephemeral: true
    });
});

bot.command('feedback')
    .description('Submit feedback via a modal')
    .onExecute(async (interaction) => {
        const modal = new Modal()
            .customId('feedback_modal')
            .title('Feedback Form')
            .addTextInput(
                new TextInput()
                    .customId('feedback_title')
                    .label('Title')
                    .short()
                    .placeholder('Brief summary of your feedback')
                    .required()
            )
            .addTextInput(
                new TextInput()
                    .customId('feedback_details')
                    .label('Details')
                    .paragraph()
                    .placeholder('Provide detailed feedback here...')
                    .minLength(10)
                    .maxLength(1000)
                    .required()
            );

        await interaction.showModal(modal);
    });

bot.onModal('feedback_modal', async (interaction) => {
    const title = interaction.fields.getTextInputValue('feedback_title');
    const details = interaction.fields.getTextInputValue('feedback_details');

    const embed = new Embed()
        .title('📝 New Feedback Received')
        .color('#43B581')
        .addField('Title', title)
        .addField('Details', details)
        .footer(`Submitted by ${interaction.user.tag}`, interaction.user.displayAvatarURL())
        .timestamp();

    await interaction.reply({
        content: 'Thank you for your feedback!',
        embeds: [embed],
        ephemeral: true
    });
});

bot.command('shop')
    .description('Example shop with buttons')
    .onExecute(async (interaction) => {
        const embed = new Embed()
            .title('🛒 Item Shop')
            .description('Purchase items using the buttons below')
            .color('#FEE75C')
            .addField('⚔️ Sword', 'Price: 100 coins', true)
            .addField('🛡️ Shield', 'Price: 75 coins', true)
            .addField('🏹 Bow', 'Price: 50 coins', true);

        const row = new ActionRow()
            .addButton(new Button().success().label('Buy Sword ⚔️').customId('buy_sword'))
            .addButton(new Button().success().label('Buy Shield 🛡️').customId('buy_shield'))
            .addButton(new Button().success().label('Buy Bow 🏹').customId('buy_bow'));

        await interaction.reply({
            embeds: [embed],
            components: [row]
        });
    });

bot.onButton('buy_*', async (interaction) => {
    const item = interaction.customId.replace('buy_', '');
    const prices = { sword: 100, shield: 75, bow: 50 };
    const icons = { sword: '⚔️', shield: '🛡️', bow: '🏹' };

    await interaction.reply({
        content: `You purchased a ${icons[item]} **${item}** for **${prices[item]} coins**!`,
        ephemeral: true
    });
});

bot.command('poll')
    .description('Create a poll')
    .stringParam('question', 'The poll question', true)
    .onExecute(async (interaction) => {
        const question = interaction.options.getString('question');

        const embed = new Embed()
            .title('📊 Poll')
            .description(question)
            .color('#5865F2')
            .footer(`Poll by ${interaction.user.tag}`, interaction.user.displayAvatarURL());

        const row = new ActionRow()
            .addButton(new Button().success().label('👍 Yes').customId(`poll_yes_${interaction.id}`))
            .addButton(new Button().danger().label('👎 No').customId(`poll_no_${interaction.id}`))
            .addButton(new Button().secondary().label('🤷 Maybe').customId(`poll_maybe_${interaction.id}`));

        await interaction.reply({
            embeds: [embed],
            components: [row]
        });
    });

bot.onButton('poll_*', async (interaction) => {
    const [, vote] = interaction.customId.split('_');
    const votes = { yes: '👍 Yes', no: '👎 No', maybe: '🤷 Maybe' };

    await interaction.reply({
        content: `You voted: **${votes[vote]}**`,
        ephemeral: true
    });
});

bot.onReady((client) => {
    console.log(`✨ Components bot ready! ${client.user.tag}`);
});

bot.start().catch(console.error);
