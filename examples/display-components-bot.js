import { config } from 'dotenv';
import {
    createBot,
    TextDisplay,
    Section,
    Thumbnail,
    MediaGallery,
    MediaGalleryItem,
    File,
    Separator,
    Container,
    Button
} from '../index.js';

config();

const bot = createBot({
    token: process.env.DISCORD_TOKEN,
    guildId: process.env.GUILD_ID
});

bot.command('textdisplay')
    .description('Show a text display component')
    .onExecute(async (interaction) => {
        const textDisplay = new TextDisplay()
            .content('This is a **TextDisplay** component! You can use __markdown__ here.');

        await interaction.reply({
            components: [textDisplay],
            flags: 1 << 15
        });
    });

bot.command('section')
    .description('Show a section with text and button')
    .onExecute(async (interaction) => {
        const section = new Section()
            .addTextDisplay(
                new TextDisplay().content('**Section Component**')
            )
            .addTextDisplay(
                new TextDisplay().content('This section contains multiple text displays')
            )
            .addTextDisplay(
                new TextDisplay().content('And a button accessory on the side!')
            )
            .setButtonAccessory(
                new Button()
                    .primary()
                    .label('Click me')
                    .customId('section_btn')
            );

        await interaction.reply({
            components: [section],
            flags: 1 << 15
        });
    });

bot.command('thumbnail')
    .description('Show a section with thumbnail')
    .onExecute(async (interaction) => {
        const section = new Section()
            .addTextDisplay(
                new TextDisplay().content('**Thumbnail Section**')
            )
            .addTextDisplay(
                new TextDisplay().content('This section has a thumbnail accessory')
            )
            .setThumbnailAccessory(
                new Thumbnail()
                    .url('https://i.imgur.com/AfFp7pu.png')
                    .description('Example thumbnail image')
            );

        await interaction.reply({
            components: [section],
            flags: 1 << 15
        });
    });

bot.command('gallery')
    .description('Show a media gallery')
    .onExecute(async (interaction) => {
        const gallery = new MediaGallery()
            .addItem(
                new MediaGalleryItem()
                    .url('https://i.imgur.com/AfFp7pu.png')
                    .description('First image')
            )
            .addItem(
                new MediaGalleryItem()
                    .url('https://i.imgur.com/wSTFkRM.png')
                    .description('Second image')
            )
            .addItem(
                new MediaGalleryItem()
                    .url('https://i.imgur.com/OB0y6MR.png')
                    .description('Third image')
                    .spoiler(true)
            );

        await interaction.reply({
            components: [gallery],
            flags: 1 << 15
        });
    });

bot.command('container')
    .description('Show a container with multiple components')
    .onExecute(async (interaction) => {
        const container = new Container()
            .accentColor('#5865F2')
            .addTextDisplay(
                new TextDisplay().content('**Container Component**')
            )
            .addTextDisplay(
                new TextDisplay().content('Containers can hold multiple components inside a rounded box')
            )
            .addSeparator(new Separator().large())
            .addSection(
                new Section()
                    .addTextDisplay(new TextDisplay().content('This is a section inside the container'))
                    .setButtonAccessory(
                        new Button()
                            .success()
                            .label('Action')
                            .customId('container_action')
                    )
            );

        await interaction.reply({
            components: [container],
            flags: 1 << 15
        });
    });

bot.command('separator')
    .description('Show separators between components')
    .onExecute(async (interaction) => {
        const components = [
            new TextDisplay().content('**First Text**'),
            new Separator().small().divider(true),
            new TextDisplay().content('**Second Text**'),
            new Separator().large().divider(false),
            new TextDisplay().content('**Third Text**')
        ];

        await interaction.reply({
            components: components,
            flags: 1 << 15
        });
    });

bot.command('rich')
    .description('Show a rich message with all display components')
    .onExecute(async (interaction) => {
        const container = new Container()
            .accentColor('#43B581')
            .addTextDisplay(
                new TextDisplay().content('# 🎨 Rich Display Components\n\nThis message showcases all display component types!')
            )
            .addSeparator(new Separator())
            .addSection(
                new Section()
                    .addTextDisplay(new TextDisplay().content('**Section with Thumbnail**'))
                    .addTextDisplay(new TextDisplay().content('Sections can have text with accessories'))
                    .setThumbnailAccessory(
                        new Thumbnail()
                            .url('https://i.imgur.com/AfFp7pu.png')
                            .description('Discord logo')
                    )
            )
            .addSeparator(new Separator())
            .addSection(
                new Section()
                    .addTextDisplay(new TextDisplay().content('**Interactive Section**'))
                    .addTextDisplay(new TextDisplay().content('You can also add buttons!'))
                    .setButtonAccessory(
                        new Button()
                            .primary()
                            .label('Learn More')
                            .customId('learn_more')
                    )
            );

        await interaction.reply({
            components: [container],
            flags: 1 << 15
        });
    });

bot.onButton('section_btn', async (interaction) => {
    await interaction.reply({
        content: 'You clicked the section button!',
        ephemeral: true
    });
});

bot.onButton('container_action', async (interaction) => {
    await interaction.reply({
        content: 'Container action triggered!',
        ephemeral: true
    });
});

bot.onButton('learn_more', async (interaction) => {
    await interaction.reply({
        content: 'Display Components are the next generation of Discord message formatting!',
        ephemeral: true
    });
});

bot.onReady((client) => {
    console.log(`✨ Display components bot ready! ${client.user.tag}`);
});

bot.start().catch(console.error);
