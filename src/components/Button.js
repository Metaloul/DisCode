import { ButtonStyle } from 'discord.js';

export const ButtonStyles = {
    PRIMARY: ButtonStyle.Primary,
    SECONDARY: ButtonStyle.Secondary,
    SUCCESS: ButtonStyle.Success,
    DANGER: ButtonStyle.Danger,
    LINK: ButtonStyle.Link
};

export class Button {
    constructor() {
        this.data = {
            type: 2
        };
    }

    customId(customId) {
        this.data.custom_id = customId;
        return this;
    }

    label(label) {
        if (label && label.length > 80) {
            throw new Error('Button label cannot exceed 80 characters');
        }
        this.data.label = label;
        return this;
    }

    style(style) {
        this.data.style = style;
        return this;
    }

    primary() {
        this.data.style = ButtonStyles.PRIMARY;
        return this;
    }

    secondary() {
        this.data.style = ButtonStyles.SECONDARY;
        return this;
    }

    success() {
        this.data.style = ButtonStyles.SUCCESS;
        return this;
    }

    danger() {
        this.data.style = ButtonStyles.DANGER;
        return this;
    }

    link(url) {
        this.data.style = ButtonStyles.LINK;
        this.data.url = url;
        delete this.data.custom_id;
        return this;
    }

    emoji(emoji) {
        if (typeof emoji === 'string') {
            this.data.emoji = { name: emoji };
        } else {
            this.data.emoji = emoji;
        }
        return this;
    }

    disabled(disabled = true) {
        this.data.disabled = disabled;
        return this;
    }

    build() {
        if (!this.data.style) {
            this.data.style = ButtonStyles.PRIMARY;
        }
        if (this.data.style !== ButtonStyles.LINK && !this.data.custom_id) {
            throw new Error('Non-link buttons must have a custom_id');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
