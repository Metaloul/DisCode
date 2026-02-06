import { Client, GatewayIntentBits } from 'discord.js';
import { CommandRegistry } from './CommandRegistry.js';
import { SlashCommand } from './SlashCommand.js';
import { UserCommand, MessageCommand } from './ContextMenuCommand.js';
import { ComponentRegistry } from './ComponentRegistry.js';

export class BotClient {
    constructor(options = {}) {
        const defaultIntents = [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.MessageContent
        ];

        const intents = options.intents || defaultIntents;

        this.client = new Client({ intents });
        this.registry = new CommandRegistry(this.client);
        this.componentRegistry = new ComponentRegistry(this.client);
        this.token = options.token;
        this.guildId = options.guildId;

        this.client.once('clientReady', () => {
            console.log(`🤖 Bot connected as ${this.client.user.tag}`);
            if (this.readyCallback) {
                this.readyCallback(this.client);
            }
        });

        this.client.on('interactionCreate', async (interaction) => {
            if (interaction.isChatInputCommand() || interaction.isAutocomplete() || interaction.isUserContextMenuCommand() || interaction.isMessageContextMenuCommand()) {
                await this.registry.handleInteraction(interaction);
            } else if (interaction.isButton() || interaction.isAnySelectMenu() || interaction.isModalSubmit()) {
                await this.componentRegistry.handleInteraction(interaction);
            }
        });
    }

    command(name) {
        const cmd = new SlashCommand(name);
        this.registry.register(cmd);
        return cmd;
    }

    registerCommand(command) {
        this.registry.register(command);
        return this;
    }

    userCommand(name) {
        const cmd = new UserCommand(name);
        this.registry.register(cmd);
        return cmd;
    }

    messageCommand(name) {
        const cmd = new MessageCommand(name);
        this.registry.register(cmd);
        return cmd;
    }

    onReady(callback) {
        this.readyCallback = callback;
        return this;
    }

    on(event, callback) {
        this.client.on(event, callback);
        return this;
    }

    once(event, callback) {
        this.client.once(event, callback);
        return this;
    }

    async start() {
        if (!this.token) {
            throw new Error('❌ Discord token missing! Use .setToken() or pass it in options.');
        }

        await this.client.login(this.token);

        await this.registry.deployCommands(
            this.token,
            this.client.user.id,
            this.guildId
        );

        return this;
    }

    setToken(token) {
        this.token = token;
        return this;
    }

    setGuildId(guildId) {
        this.guildId = guildId;
        return this;
    }

    onButton(customId, handler) {
        this.componentRegistry.registerButton(customId, handler);
        return this;
    }

    onSelectMenu(customId, handler) {
        this.componentRegistry.registerSelectMenu(customId, handler);
        return this;
    }

    onModal(customId, handler) {
        this.componentRegistry.registerModal(customId, handler);
        return this;
    }

    onMessageCreate(handler) {
        this.client.on('messageCreate', handler);
        return this;
    }

    onMessageUpdate(handler) {
        this.client.on('messageUpdate', handler);
        return this;
    }

    onMessageDelete(handler) {
        this.client.on('messageDelete', handler);
        return this;
    }

    onMessageBulkDelete(handler) {
        this.client.on('messageDeleteBulk', handler);
        return this;
    }

    onGuildMemberAdd(handler) {
        this.client.on('guildMemberAdd', handler);
        return this;
    }

    onGuildMemberRemove(handler) {
        this.client.on('guildMemberRemove', handler);
        return this;
    }

    onGuildMemberUpdate(handler) {
        this.client.on('guildMemberUpdate', handler);
        return this;
    }

    onGuildCreate(handler) {
        this.client.on('guildCreate', handler);
        return this;
    }

    onGuildDelete(handler) {
        this.client.on('guildDelete', handler);
        return this;
    }

    onGuildUpdate(handler) {
        this.client.on('guildUpdate', handler);
        return this;
    }

    onGuildBanAdd(handler) {
        this.client.on('guildBanAdd', handler);
        return this;
    }

    onGuildBanRemove(handler) {
        this.client.on('guildBanRemove', handler);
        return this;
    }

    onVoiceStateUpdate(handler) {
        this.client.on('voiceStateUpdate', handler);
        return this;
    }

    onMessageReactionAdd(handler) {
        this.client.on('messageReactionAdd', handler);
        return this;
    }

    onMessageReactionRemove(handler) {
        this.client.on('messageReactionRemove', handler);
        return this;
    }

    onMessageReactionRemoveAll(handler) {
        this.client.on('messageReactionRemoveAll', handler);
        return this;
    }

    onChannelCreate(handler) {
        this.client.on('channelCreate', handler);
        return this;
    }

    onChannelDelete(handler) {
        this.client.on('channelDelete', handler);
        return this;
    }

    onChannelUpdate(handler) {
        this.client.on('channelUpdate', handler);
        return this;
    }

    onRoleCreate(handler) {
        this.client.on('roleCreate', handler);
        return this;
    }

    onRoleDelete(handler) {
        this.client.on('roleDelete', handler);
        return this;
    }

    onRoleUpdate(handler) {
        this.client.on('roleUpdate', handler);
        return this;
    }

    onThreadCreate(handler) {
        this.client.on('threadCreate', handler);
        return this;
    }

    onThreadDelete(handler) {
        this.client.on('threadDelete', handler);
        return this;
    }

    onThreadUpdate(handler) {
        this.client.on('threadUpdate', handler);
        return this;
    }

    onPresenceUpdate(handler) {
        this.client.on('presenceUpdate', handler);
        return this;
    }

    onTypingStart(handler) {
        this.client.on('typingStart', handler);
        return this;
    }

    onInviteCreate(handler) {
        this.client.on('inviteCreate', handler);
        return this;
    }

    onInviteDelete(handler) {
        this.client.on('inviteDelete', handler);
        return this;
    }

    onEmojiCreate(handler) {
        this.client.on('emojiCreate', handler);
        return this;
    }

    onEmojiDelete(handler) {
        this.client.on('emojiDelete', handler);
        return this;
    }

    onEmojiUpdate(handler) {
        this.client.on('emojiUpdate', handler);
        return this;
    }

    onStickerCreate(handler) {
        this.client.on('stickerCreate', handler);
        return this;
    }

    onStickerDelete(handler) {
        this.client.on('stickerDelete', handler);
        return this;
    }

    onStickerUpdate(handler) {
        this.client.on('stickerUpdate', handler);
        return this;
    }

    getClient() {
        return this.client;
    }
}

export function createBot(options = {}) {
    return new BotClient(options);
}
