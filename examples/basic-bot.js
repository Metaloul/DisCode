import { config } from 'dotenv';
import { createBot } from '../index.js';

config();

const bot = createBot({
    token: process.env.DISCORD_TOKEN,
    guildId: process.env.GUILD_ID
});

bot.command('ping')
    .description('Répond avec pong!')
    .onExecute(async (interaction) => {
        await interaction.reply('🏓 Pong!');
    });

bot.command('hello')
    .description('Salue un utilisateur')
    .userParam('utilisateur', 'L\'utilisateur à saluer', true)
    .onExecute(async (interaction) => {
        const user = interaction.options.getUser('utilisateur');
        await interaction.reply(`👋 Bonjour ${user}!`);
    });

bot.command('say')
    .description('Fait répéter quelque chose au bot')
    .stringParam('texte', 'Le texte à répéter', true)
    .minLength(1)
    .maxLength(100)
    .onExecute(async (interaction) => {
        const text = interaction.options.getString('texte');
        await interaction.reply(text);
    });

bot.command('roll')
    .description('Lance un dé')
    .integerParam('faces', 'Nombre de faces du dé', false)
    .minValue(2)
    .maxValue(100)
    .onExecute(async (interaction) => {
        const faces = interaction.options.getInteger('faces') || 6;
        const result = Math.floor(Math.random() * faces) + 1;
        await interaction.reply(`🎲 Résultat: ${result} (dé à ${faces} faces)`);
    });

bot.command('random')
    .description('Génère un nombre aléatoire')
    .numberParam('min', 'Valeur minimale', true)
    .numberParam('max', 'Valeur maximale', true)
    .onExecute(async (interaction) => {
        const min = interaction.options.getNumber('min');
        const max = interaction.options.getNumber('max');
        const result = Math.random() * (max - min) + min;
        await interaction.reply(`🎲 Nombre aléatoire entre ${min} et ${max}: ${result.toFixed(2)}`);
    });

bot.onReady((client) => {
    console.log(`✨ Bot prêt! Connecté à ${client.guilds.cache.size} serveur(s)`);
});

bot.start().catch(console.error);
