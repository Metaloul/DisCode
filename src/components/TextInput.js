import { TextInputStyle } from 'discord.js';

export const TextInputStyles = {
    SHORT: TextInputStyle.Short,
    PARAGRAPH: TextInputStyle.Paragraph
};

export class TextInput {
    constructor() {
        this.data = {
            type: 4
        };
    }

    customId(customId) {
        this.data.custom_id = customId;
        return this;
    }

    label(label) {
        if (label && label.length > 45) {
            throw new Error('Text input label cannot exceed 45 characters');
        }
        this.data.label = label;
        return this;
    }

    style(style) {
        this.data.style = style;
        return this;
    }

    short() {
        this.data.style = TextInputStyles.SHORT;
        return this;
    }

    paragraph() {
        this.data.style = TextInputStyles.PARAGRAPH;
        return this;
    }

    placeholder(placeholder) {
        if (placeholder && placeholder.length > 100) {
            throw new Error('Placeholder cannot exceed 100 characters');
        }
        this.data.placeholder = placeholder;
        return this;
    }

    value(value) {
        if (value && value.length > 4000) {
            throw new Error('Value cannot exceed 4000 characters');
        }
        this.data.value = value;
        return this;
    }

    minLength(min) {
        if (min < 0 || min > 4000) {
            throw new Error('Min length must be between 0 and 4000');
        }
        this.data.min_length = min;
        return this;
    }

    maxLength(max) {
        if (max < 1 || max > 4000) {
            throw new Error('Max length must be between 1 and 4000');
        }
        this.data.max_length = max;
        return this;
    }

    required(required = true) {
        this.data.required = required;
        return this;
    }

    build() {
        if (!this.data.custom_id) {
            throw new Error('Text input must have a custom_id');
        }
        if (!this.data.label) {
            throw new Error('Text input must have a label');
        }
        if (!this.data.style) {
            this.data.style = TextInputStyles.SHORT;
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
