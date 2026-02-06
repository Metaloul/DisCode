import { REST, Routes } from 'discord.js';

export class CommandRegistry {
    constructor(client) {
        this.client = client;
        this.commands = new Map();
    }

    register(command) {
        this.commands.set(command.data.name, command);
        return this;
    }

    async deployCommands(token, clientId, guildId = null) {
        const rest = new REST({ version: '10' }).setToken(token);

        const commandsData = Array.from(this.commands.values()).map(cmd => cmd.toJSON());

        try {
            console.log(`🔄 Registering ${commandsData.length} command(s)...`);

            const route = guildId
                ? Routes.applicationGuildCommands(clientId, guildId)
                : Routes.applicationCommands(clientId);

            await rest.put(route, { body: commandsData });

            console.log(`✅ ${commandsData.length} command(s) registered successfully!`);
        } catch (error) {
            console.error('❌ Error registering commands:', error);
            throw error;
        }
    }

    handleInteraction(interaction) {
        if (interaction.isChatInputCommand()) {
            return this.handleCommand(interaction);
        } else if (interaction.isAutocomplete()) {
            return this.handleAutocomplete(interaction);
        } else if (interaction.isUserContextMenuCommand() || interaction.isMessageContextMenuCommand()) {
            return this.handleContextMenu(interaction);
        }
    }

    async handleContextMenu(interaction) {
        const command = this.commands.get(interaction.commandName);

        if (!command) {
            console.error(`❌ Context menu command not found: ${interaction.commandName}`);
            return;
        }

        if (!command.handler) {
            console.error(`❌ No handler defined for context menu: ${interaction.commandName}`);
            return;
        }

        try {
            await command.handler(interaction);
        } catch (error) {
            console.error(`❌ Error executing ${interaction.commandName}:`, error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({
                    content: 'An error occurred while executing this command.',
                    flags: 64
                }).catch(() => { });
            }
        }
    }

    async handleCommand(interaction) {
        const command = this.commands.get(interaction.commandName);

        if (!command) {
            console.error(`❌ Unknown command: ${interaction.commandName}`);
            return;
        }

        if (!command.handler) {
            console.error(`❌ No handler defined for: ${interaction.commandName}`);
            await interaction.reply({ content: 'This command is not yet implemented.', ephemeral: true });
            return;
        }

        try {
            await command.handler(interaction);
        } catch (error) {
            console.error(`❌ Error executing ${interaction.commandName}:`, error);

            const errorMessage = { content: 'An error occurred while executing this command.', ephemeral: true };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    }

    async handleAutocomplete(interaction) {
        const command = this.commands.get(interaction.commandName);

        if (!command || !command.autocompleteHandler) {
            return;
        }

        try {
            await command.autocompleteHandler(interaction);
        } catch (error) {
            console.error(`❌ Error during autocomplete for ${interaction.commandName}:`, error);
        }
    }
}
