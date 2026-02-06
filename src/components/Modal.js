import { ActionRow } from './ActionRow.js';

export class Modal {
    constructor() {
        this.data = {
            title: '',
            custom_id: '',
            components: []
        };
    }

    customId(customId) {
        this.data.custom_id = customId;
        return this;
    }

    title(title) {
        if (title && title.length > 45) {
            throw new Error('Modal title cannot exceed 45 characters');
        }
        this.data.title = title;
        return this;
    }

    addTextInput(textInput) {
        if (this.data.components.length >= 5) {
            throw new Error('Modal cannot have more than 5 text inputs');
        }

        const row = new ActionRow();
        row.data.components = [textInput.build ? textInput.build() : textInput];
        this.data.components.push(row.build());
        return this;
    }

    addTextInputs(...textInputs) {
        textInputs.forEach(input => this.addTextInput(input));
        return this;
    }

    addActionRow(actionRow) {
        if (this.data.components.length >= 5) {
            throw new Error('Modal cannot have more than 5 action rows');
        }
        this.data.components.push(actionRow.build ? actionRow.build() : actionRow);
        return this;
    }

    build() {
        if (!this.data.custom_id) {
            throw new Error('Modal must have a custom_id');
        }
        if (!this.data.title) {
            throw new Error('Modal must have a title');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
