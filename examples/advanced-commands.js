import { config } from 'dotenv';
import { createBot, ParamType, ChannelType } from '../index.js';

config();

const bot = createBot({
    token: process.env.DISCORD_TOKEN,
    guildId: process.env.GUILD_ID
});

bot.command('color')
    .description('Choisir une couleur')
    .stringParam('couleur', 'Ta couleur préférée', true)
    .choices(
        { name: '❤️ Rouge', value: 'red' },
        { name: '💙 Bleu', value: 'blue' },
        { name: '💚 Vert', value: 'green' },
        { name: '💛 Jaune', value: 'yellow' }
    )
    .onExecute(async (interaction) => {
        const color = interaction.options.getString('couleur');
        const colorNames = {
            red: '❤️ rouge',
            blue: '💙 bleu',
            green: '💚 vert',
            yellow: '💛 jaune'
        };
        await interaction.reply(`Tu as choisi la couleur ${colorNames[color]}!`);
    });

bot.command('admin')
    .description('Commandes d\'administration')
    .subcommand('kick', 'Expulser un membre', (sub) => {
        sub.userParam('membre', 'Le membre à expulser', true);
        sub.stringParam('raison', 'La raison de l\'expulsion', false);
    })
    .subcommand('ban', 'Bannir un membre', (sub) => {
        sub.userParam('membre', 'Le membre à bannir', true);
        sub.stringParam('raison', 'La raison du bannissement', false);
        sub.integerParam('durée', 'Durée en jours', false)
            .minValue(1)
            .maxValue(365);
    })
    .onExecute(async (interaction) => {
        const subcommand = interaction.options.getSubcommand();
        const member = interaction.options.getUser('membre');
        const reason = interaction.options.getString('raison') || 'Aucune raison fournie';

        if (subcommand === 'kick') {
            await interaction.reply(`⚠️ ${member} a été expulsé. Raison: ${reason}`);
        } else if (subcommand === 'ban') {
            const duration = interaction.options.getInteger('durée') || 'permanent';
            await interaction.reply(`🔨 ${member} a été banni pour ${duration} jour(s). Raison: ${reason}`);
        }
    });

bot.command('channel')
    .description('Gérer les salons')
    .subcommandGroup('text', 'Gérer les salons textuels', (group) => {
        group.subcommand('create', 'Créer un salon textuel', (sub) => {
            sub.stringParam('nom', 'Nom du salon', true);
        });
        group.subcommand('delete', 'Supprimer un salon textuel', (sub) => {
            sub.channelParam('salon', 'Le salon à supprimer', true);
        });
    })
    .subcommandGroup('voice', 'Gérer les salons vocaux', (group) => {
        group.subcommand('create', 'Créer un salon vocal', (sub) => {
            sub.stringParam('nom', 'Nom du salon', true);
            sub.integerParam('limite', 'Limite d\'utilisateurs', false)
                .minValue(0)
                .maxValue(99);
        });
        group.subcommand('delete', 'Supprimer un salon vocal', (sub) => {
            sub.channelParam('salon', 'Le salon à supprimer', true);
        });
    })
    .onExecute(async (interaction) => {
        const group = interaction.options.getSubcommandGroup();
        const subcommand = interaction.options.getSubcommand();

        await interaction.reply(`🔧 Groupe: ${group}, Commande: ${subcommand}`);
    });

bot.command('send')
    .description('Envoyer un message dans un salon')
    .channelParam('salon', 'Le salon où envoyer le message', true)
    .channelTypes(ChannelType.GUILD_TEXT, ChannelType.GUILD_ANNOUNCEMENT)
    .stringParam('message', 'Le message à envoyer', true)
    .onExecute(async (interaction) => {
        const channel = interaction.options.getChannel('salon');
        const message = interaction.options.getString('message');

        try {
            const fetchedChannel = await interaction.client.channels.fetch(channel.id);
            await fetchedChannel.send(message);
            await interaction.reply({ content: `✅ Message envoyé dans ${channel}!`, ephemeral: true });
        } catch (error) {
            await interaction.reply({ content: `❌ Erreur: ${error.message}`, ephemeral: true });
        }
    });

bot.command('role')
    .description('Donner un rôle à un membre')
    .userParam('membre', 'Le membre', true)
    .roleParam('rôle', 'Le rôle à donner', true)
    .onExecute(async (interaction) => {
        const user = interaction.options.getUser('membre');
        const role = interaction.options.getRole('rôle');

        await interaction.reply(`➕ Rôle ${role} ajouté à ${user}!`);
    });

bot.command('mention')
    .description('Mentionner quelqu\'un ou quelque chose')
    .mentionableParam('cible', 'Utilisateur ou rôle à mentionner', true)
    .onExecute(async (interaction) => {
        const target = interaction.options.getMentionable('cible');
        await interaction.reply(`📢 ${target}!`);
    });

bot.command('upload')
    .description('Analyser un fichier uploadé')
    .attachmentParam('fichier', 'Le fichier à analyser', true)
    .onExecute(async (interaction) => {
        const attachment = interaction.options.getAttachment('fichier');

        await interaction.reply({
            content: `📎 Fichier reçu!\n**Nom:** ${attachment.name}\n**Taille:** ${(attachment.size / 1024).toFixed(2)} KB\n**Type:** ${attachment.contentType || 'inconnu'}\n**URL:** ${attachment.url}`
        });
    });

const languages = ['javascript', 'python', 'java', 'csharp', 'cpp', 'rust', 'go', 'typescript'];

bot.command('code')
    .description('Chercher de la documentation sur un langage')
    .stringParam('langage', 'Le langage de programmation', true)
    .autocomplete()
    .onExecute(async (interaction) => {
        const language = interaction.options.getString('langage');
        await interaction.reply(`📚 Recherche de documentation pour: ${language}`);
    })
    .onAutocomplete(async (interaction) => {
        const focusedValue = interaction.options.getFocused().toLowerCase();
        const filtered = languages.filter(lang => lang.includes(focusedValue));
        await interaction.respond(
            filtered.slice(0, 25).map(lang => ({ name: lang, value: lang }))
        );
    });

bot.command('toggle')
    .description('Activer ou désactiver une fonctionnalité')
    .stringParam('fonctionnalité', 'La fonctionnalité à modifier', true)
    .choices('notifications', 'logs', 'modération', 'musique')
    .booleanParam('activer', 'Activer ou désactiver', true)
    .onExecute(async (interaction) => {
        const feature = interaction.options.getString('fonctionnalité');
        const enabled = interaction.options.getBoolean('activer');
        const status = enabled ? '✅ activée' : '❌ désactivée';

        await interaction.reply(`La fonctionnalité **${feature}** est maintenant ${status}.`);
    });

bot.onReady((client) => {
    console.log(`✨ Bot avancé prêt! ${client.user.tag}`);
});

bot.start().catch(console.error);
