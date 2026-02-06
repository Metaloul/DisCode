export const SelectMenuTypes = {
    STRING: 3,
    USER: 5,
    ROLE: 6,
    MENTIONABLE: 7,
    CHANNEL: 8
};

export class SelectMenu {
    constructor(type = SelectMenuTypes.STRING) {
        this.data = {
            type: type,
            options: []
        };
    }

    customId(customId) {
        this.data.custom_id = customId;
        return this;
    }

    placeholder(placeholder) {
        if (placeholder && placeholder.length > 150) {
            throw new Error('Placeholder cannot exceed 150 characters');
        }
        this.data.placeholder = placeholder;
        return this;
    }

    minValues(min) {
        this.data.min_values = min;
        return this;
    }

    maxValues(max) {
        this.data.max_values = max;
        return this;
    }

    disabled(disabled = true) {
        this.data.disabled = disabled;
        return this;
    }

    addOption(label, value, description, emoji, isDefault = false) {
        if (this.data.type !== SelectMenuTypes.STRING) {
            throw new Error('Only string select menus can have options');
        }
        if (this.data.options.length >= 25) {
            throw new Error('Select menu cannot have more than 25 options');
        }
        if (label && label.length > 100) {
            throw new Error('Option label cannot exceed 100 characters');
        }
        if (value && value.length > 100) {
            throw new Error('Option value cannot exceed 100 characters');
        }
        if (description && description.length > 100) {
            throw new Error('Option description cannot exceed 100 characters');
        }

        const option = { label, value };
        if (description) option.description = description;
        if (emoji) {
            option.emoji = typeof emoji === 'string' ? { name: emoji } : emoji;
        }
        if (isDefault) option.default = true;

        this.data.options.push(option);
        return this;
    }

    addOptions(...options) {
        options.forEach(opt => {
            if (typeof opt === 'object' && opt.label && opt.value) {
                this.addOption(opt.label, opt.value, opt.description, opt.emoji, opt.default);
            }
        });
        return this;
    }

    channelTypes(...types) {
        if (this.data.type !== SelectMenuTypes.CHANNEL) {
            throw new Error('Only channel select menus can have channel types');
        }
        this.data.channel_types = types;
        return this;
    }

    build() {
        if (!this.data.custom_id) {
            throw new Error('Select menu must have a custom_id');
        }
        if (this.data.type === SelectMenuTypes.STRING && this.data.options.length === 0) {
            throw new Error('String select menu must have at least one option');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}

export class StringSelect extends SelectMenu {
    constructor() {
        super(SelectMenuTypes.STRING);
    }
}

export class UserSelect extends SelectMenu {
    constructor() {
        super(SelectMenuTypes.USER);
    }
}

export class RoleSelect extends SelectMenu {
    constructor() {
        super(SelectMenuTypes.ROLE);
    }
}

export class MentionableSelect extends SelectMenu {
    constructor() {
        super(SelectMenuTypes.MENTIONABLE);
    }
}

export class ChannelSelect extends SelectMenu {
    constructor() {
        super(SelectMenuTypes.CHANNEL);
    }
}
