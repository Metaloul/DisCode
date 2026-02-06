# 🤖 DisCode

Une librairie JavaScript ultra-simple pour créer des bots Discord facilement avec une API fluide et intuitive.

## ✨ Fonctionnalités

- 🚀 **Initialisation simplissime** - Créez un bot en quelques lignes
- 🔧 **API Fluide** - Syntaxe chainable et intuitive
- ⚡ **Auto-registration** - Les commandes sont automatiquement enregistrées
- 🎯 **Support complet** - Tous les types de paramètres Discord
- 📝 **Sous-commandes** - Support des sous-commandes et groupes
- 🔍 **Autocomplete** - Suggestions automatiques pour vos commandes
- �️ **Composants d'affichage** - Création d'interfaces riches et interactives
- �💡 **Type-safe** - Gestion propre des interactions

## 📦 Installation

```bash
npm install discord.js
```

Copiez ensuite la librairie dans votre projet ou utilisez-la comme module local.

## 🚀 Démarrage Rapide

### Configuration

Créez un fichier `.env` avec votre token Discord:

```env
DISCORD_TOKEN=votre_token_ici
GUILD_ID=votre_guild_id_optionnel
```

### Bot Basique

```javascript
import { createBot } from './index.js';

const bot = createBot({
  token: process.env.DISCORD_TOKEN
});

bot.command('ping')
  .description('Répond avec pong!')
  .onExecute(async (interaction) => {
    await interaction.reply('🏓 Pong!');
  });

bot.start();
```

## 📚 Documentation

### Créer un Bot

```javascript
import { createBot } from './index.js';

const bot = createBot({
  token: 'VOTRE_TOKEN',
  guildId: 'GUILD_ID_OPTIONNEL'
});
```

### Créer des Commandes

#### Commande Simple

```javascript
bot.command('hello')
  .description('Salue l\'utilisateur')
  .onExecute(async (interaction) => {
    await interaction.reply('Bonjour! 👋');
  });
```

#### Avec Paramètres

##### String (Texte)

```javascript
bot.command('say')
  .description('Répète un message')
  .stringParam('texte', 'Le texte à répéter', true)
    .minLength(1)
    .maxLength(100)
    .done()
  .onExecute(async (interaction) => {
    const text = interaction.options.getString('texte');
    await interaction.reply(text);
  });
```

##### Integer (Nombre entier)

```javascript
bot.command('roll')
  .description('Lance un dé')
  .integerParam('faces', 'Nombre de faces', false)
    .minValue(2)
    .maxValue(100)
    .done()
  .onExecute(async (interaction) => {
    const faces = interaction.options.getInteger('faces') || 6;
    const result = Math.floor(Math.random() * faces) + 1;
    await interaction.reply(`🎲 ${result}`);
  });
```

##### Number (Nombre décimal)

```javascript
bot.command('random')
  .description('Nombre aléatoire')
  .numberParam('min', 'Minimum', true)
  .numberParam('max', 'Maximum', true)
  .onExecute(async (interaction) => {
    const min = interaction.options.getNumber('min');
    const max = interaction.options.getNumber('max');
    const result = Math.random() * (max - min) + min;
    await interaction.reply(`Résultat: ${result.toFixed(2)}`);
  });
```

##### Boolean (Oui/Non)

```javascript
bot.command('notify')
  .description('Activer les notifications')
  .booleanParam('activer', 'Activer ou désactiver', true)
  .onExecute(async (interaction) => {
    const enabled = interaction.options.getBoolean('activer');
    await interaction.reply(enabled ? 'Activé ✅' : 'Désactivé ❌');
  });
```

##### User (Utilisateur)

```javascript
bot.command('hug')
  .description('Faire un câlin')
  .userParam('utilisateur', 'L\'utilisateur', true)
  .onExecute(async (interaction) => {
    const user = interaction.options.getUser('utilisateur');
    await interaction.reply(`🤗 Câlin pour ${user}!`);
  });
```

##### Channel (Salon)

```javascript
import { ChannelType } from './index.js';

bot.command('send')
  .description('Envoyer un message')
  .channelParam('salon', 'Le salon', true)
    .channelTypes(ChannelType.GUILD_TEXT)
    .done()
  .stringParam('message', 'Le message', true)
  .onExecute(async (interaction) => {
    const channel = interaction.options.getChannel('salon');
    const message = interaction.options.getString('message');
    await channel.send(message);
    await interaction.reply('Envoyé! ✅');
  });
```

##### Role (Rôle)

```javascript
bot.command('give-role')
  .description('Donner un rôle')
  .userParam('membre', 'Le membre', true)
  .roleParam('rôle', 'Le rôle', true)
  .onExecute(async (interaction) => {
    const user = interaction.options.getUser('membre');
    const role = interaction.options.getRole('rôle');
    await interaction.reply(`Rôle ${role} donné à ${user}`);
  });
```

##### Mentionable (Mention)

```javascript
bot.command('mention')
  .description('Mentionner')
  .mentionableParam('cible', 'Utilisateur ou rôle', true)
  .onExecute(async (interaction) => {
    const target = interaction.options.getMentionable('cible');
    await interaction.reply(`📢 ${target}!`);
  });
```

##### Attachment (Fichier)

```javascript
bot.command('analyze')
  .description('Analyser un fichier')
  .attachmentParam('fichier', 'Le fichier', true)
  .onExecute(async (interaction) => {
    const file = interaction.options.getAttachment('fichier');
    await interaction.reply(`Fichier: ${file.name} (${file.size} bytes)`);
  });
```

#### Avec Choix Prédéfinis

```javascript
bot.command('color')
  .description('Choisir une couleur')
  .stringParam('couleur', 'Ta couleur', true)
    .choices(
      { name: '❤️ Rouge', value: 'red' },
      { name: '💙 Bleu', value: 'blue' },
      { name: '💚 Vert', value: 'green' }
    )
    .done()
  .onExecute(async (interaction) => {
    const color = interaction.options.getString('couleur');
    await interaction.reply(`Couleur: ${color}`);
  });
```

Ou plus simplement:

```javascript
bot.command('size')
  .description('Choisir une taille')
  .stringParam('taille', 'La taille', true)
    .choices('Petit', 'Moyen', 'Grand')
    .done()
  .onExecute(async (interaction) => {
    const size = interaction.options.getString('taille');
    await interaction.reply(`Taille: ${size}`);
  });
```

#### Autocomplete

```javascript
const languages = ['javascript', 'python', 'java', 'rust'];

bot.command('code')
  .description('Documentation')
  .stringParam('langage', 'Le langage', true)
    .autocomplete()
    .done()
  .onExecute(async (interaction) => {
    const lang = interaction.options.getString('langage');
    await interaction.reply(`Documentation pour: ${lang}`);
  })
  .onAutocomplete(async (interaction) => {
    const focused = interaction.options.getFocused().toLowerCase();
    const filtered = languages.filter(l => l.includes(focused));
    await interaction.respond(
      filtered.map(lang => ({ name: lang, value: lang }))
    );
  });
```

#### Sous-commandes

```javascript
bot.command('admin')
  .description('Commandes admin')
  .subcommand('kick', 'Expulser', (sub) => {
    sub.userParam('membre', 'Le membre', true);
    sub.stringParam('raison', 'La raison', false);
  })
  .subcommand('ban', 'Bannir', (sub) => {
    sub.userParam('membre', 'Le membre', true);
    sub.integerParam('durée', 'Durée en jours', false);
  })
  .onExecute(async (interaction) => {
    const subcommand = interaction.options.getSubcommand();
    const member = interaction.options.getUser('membre');
    
    if (subcommand === 'kick') {
      await interaction.reply(`${member} expulsé`);
    } else if (subcommand === 'ban') {
      const days = interaction.options.getInteger('durée') || 7;
      await interaction.reply(`${member} banni pour ${days} jours`);
    }
  });
```

#### Groupes de Sous-commandes

```javascript
bot.command('manage')
  .description('Gérer le serveur')
  .subcommandGroup('channel', 'Gérer les salons', (group) => {
    group.subcommand('create', 'Créer', (sub) => {
      sub.stringParam('nom', 'Nom du salon', true);
    });
    group.subcommand('delete', 'Supprimer', (sub) => {
      sub.channelParam('salon', 'Le salon', true);
    });
  })
  .subcommandGroup('role', 'Gérer les rôles', (group) => {
    group.subcommand('create', 'Créer', (sub) => {
      sub.stringParam('nom', 'Nom du rôle', true);
    });
    group.subcommand('delete', 'Supprimer', (sub) => {
      sub.roleParam('rôle', 'Le rôle', true);
    });
  })
  .onExecute(async (interaction) => {
    const group = interaction.options.getSubcommandGroup();
    const subcommand = interaction.options.getSubcommand();
    await interaction.reply(`${group}/${subcommand}`);
  });
```

### 🖼️ Composants d'Affichage

Créez des interfaces riches avec les composants d'affichage.

> [!IMPORTANT]
> Pour afficher ces composants, vous devez ajouter le flag `1 << 15` (Suppress Notifications) pour certains types de rendus (comme les messages silencieux) ou selon les besoins de votre implémentation.

#### TextDisplay & Section

```javascript
import { TextDisplay, Section, Button } from './index.js';

bot.command('profile')
  .description('Afficher le profil')
  .onExecute(async (interaction) => {
    const section = new Section()
      .addTextDisplay(new TextDisplay().content('# Mon Profil'))
      .addTextDisplay(new TextDisplay().content('Voici mes informations...'))
      // Max 3 TextDisplay par Section
      .setButtonAccessory(
        new Button()
          .primary()
          .label('Modifier')
          .customId('edit_profile')
      );
      
    await interaction.reply({ 
      components: [section],
      flags: 1 << 15 
    });
  });
```

#### Container

Regroupez vos composants dans un conteneur stylisé.

```javascript
import { Container, Separator } from './index.js';

const container = new Container()
  .accentColor('#ff0000')
  .addTextDisplay(new TextDisplay().content('**Titre Principal**'))
  .addSeparator(new Separator())
  .addSection(new Section().addTextDisplay(new TextDisplay().content('Contenu...')));
```

#### Media Gallery

Affichez une galerie d'images.

```javascript
import { MediaGallery, MediaGalleryItem } from './index.js';

const gallery = new MediaGallery()
  .addItem(new MediaGalleryItem().url('https://example.com/image1.png'))
  .addItem(new MediaGalleryItem().url('https://example.com/image2.png'));
```

### 🖱️ Interactions de Composants

Gérez les clics sur les boutons, menus déroulants et modales.

```javascript
// Boutons
bot.onButton('start_game', async (interaction) => {
  await interaction.reply({ content: 'Jeu démarré!', flags: 64 });
});

// Menus de sélection
bot.onSelectMenu('choose_class', async (interaction) => {
  const choice = interaction.values[0];
  await interaction.reply(`Classe choisie: ${choice}`);
});

// Modales
bot.onModal('feedback_form', async (interaction) => {
  const feedback = interaction.fields.getTextInputValue('feedback_text');
  await interaction.reply('Merci pour votre retour!');
});
```

### Événements

```javascript
bot.onReady((client) => {
  console.log(`Bot connecté: ${client.user.tag}`);
});

bot.on('messageCreate', (message) => {
  if (message.content === '!hello') {
    message.reply('Salut!');
  }
});
```

### Démarrer le Bot

```javascript
await bot.start();
```

## 🎯 API Complète

### BotClient

```javascript
createBot(options)
  .command(name)           
  .registerCommand(cmd)    
  .onReady(callback)       
  .on(event, callback)     
  .once(event, callback)   
  .start()                 
  .setToken(token)         
  .setGuildId(id)          
  .onButton(id, handler)
  .onSelectMenu(id, handler)
  .onModal(id, handler)
  .getClient()             
```

### SlashCommand

```javascript
command(name)
  .description(desc)
  .stringParam(name, desc, required)
  .integerParam(name, desc, required)
  .numberParam(name, desc, required)
  .booleanParam(name, desc, required)
  .userParam(name, desc, required)
  .channelParam(name, desc, required)
  .roleParam(name, desc, required)
  .mentionableParam(name, desc, required)
  .attachmentParam(name, desc, required)
  .subcommand(name, desc, builder)
  .subcommandGroup(name, desc, builder)
  .onExecute(callback)
  .onAutocomplete(callback)
```

### Modificateurs de Paramètres

```javascript
param
  .choices(...choices)      
  .minValue(min)            
  .maxValue(max)            
  .minLength(min)           
  .maxLength(max)           
  .channelTypes(...types)   
  .autocomplete()           
  .done()                   
```

## 📖 Exemples

Consultez le dossier `examples/` pour des exemples complets:

- **`basic-bot.js`** - Bot basique avec commandes simples
- **`advanced-commands.js`** - Exemples avancés avec toutes les fonctionnalités
- **`display-components-bot.js`** - Démonstration des composants d'affichage
- **`giveaway-bot.js`** - Bot de giveaway complet utilisant les nouveaux composants

## 🔑 Obtenir un Token Discord

1. Allez sur [Discord Developer Portal](https://discord.com/developers/applications)
2. Créez une nouvelle application
3. Allez dans "Bot" et créez un bot
4. Copiez le token
5. Activez les intents nécessaires (Server Members, Message Content si besoin)
6. Utilisez l'OAuth2 URL Generator pour inviter votre bot

## 📝 License

MIT

## 🤝 Contribution

Les contributions sont les bienvenues! N'hésitez pas à ouvrir une issue ou pull request.
