export class ComponentRegistry {
    constructor(client) {
        this.client = client;
        this.buttonHandlers = new Map();
        this.selectMenuHandlers = new Map();
        this.modalHandlers = new Map();
    }

    registerButton(customId, handler) {
        this.buttonHandlers.set(customId, handler);
        return this;
    }

    registerSelectMenu(customId, handler) {
        this.selectMenuHandlers.set(customId, handler);
        return this;
    }

    registerModal(customId, handler) {
        this.modalHandlers.set(customId, handler);
        return this;
    }

    findHandler(map, customId) {
        if (map.has(customId)) {
            return map.get(customId);
        }

        for (const [pattern, handler] of map.entries()) {
            if (pattern.includes('*')) {
                const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
                if (regex.test(customId)) {
                    return handler;
                }
            }
        }

        return null;
    }

    async handleInteraction(interaction) {
        if (interaction.isButton()) {
            return this.handleButton(interaction);
        } else if (interaction.isStringSelectMenu() || interaction.isUserSelectMenu() ||
            interaction.isRoleSelectMenu() || interaction.isChannelSelectMenu() ||
            interaction.isMentionableSelectMenu()) {
            return this.handleSelectMenu(interaction);
        } else if (interaction.isModalSubmit()) {
            return this.handleModal(interaction);
        }
    }

    async handleButton(interaction) {
        const handler = this.findHandler(this.buttonHandlers, interaction.customId);

        if (!handler) {
            console.error(`❌ No handler found for button: ${interaction.customId}`);
            return;
        }

        try {
            await handler(interaction);
        } catch (error) {
            console.error(`❌ Error handling button ${interaction.customId}:`, error);

            const errorMessage = { content: 'An error occurred while handling this button.', ephemeral: true };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    }

    async handleSelectMenu(interaction) {
        const handler = this.findHandler(this.selectMenuHandlers, interaction.customId);

        if (!handler) {
            console.error(`❌ No handler found for select menu: ${interaction.customId}`);
            return;
        }

        try {
            await handler(interaction);
        } catch (error) {
            console.error(`❌ Error handling select menu ${interaction.customId}:`, error);

            const errorMessage = { content: 'An error occurred while handling this selection.', ephemeral: true };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    }

    async handleModal(interaction) {
        const handler = this.findHandler(this.modalHandlers, interaction.customId);

        if (!handler) {
            console.error(`❌ No handler found for modal: ${interaction.customId}`);
            return;
        }

        try {
            await handler(interaction);
        } catch (error) {
            console.error(`❌ Error handling modal ${interaction.customId}:`, error);

            const errorMessage = { content: 'An error occurred while processing your submission.', ephemeral: true };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    }
}
