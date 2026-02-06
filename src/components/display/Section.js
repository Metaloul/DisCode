import { TextDisplay } from './TextDisplay.js';

export class Section {
    constructor() {
        this.data = {
            type: 9,
            components: []
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    addTextDisplay(textDisplay) {
        if (this.data.components.length >= 3) {
            throw new Error('Section can have at most 3 TextDisplay components');
        }
        const built = textDisplay.build ? textDisplay.build() : textDisplay;
        this.data.components.push(built);
        return this;
    }

    addTextDisplays(...textDisplays) {
        textDisplays.forEach(td => this.addTextDisplay(td));
        return this;
    }

    setButtonAccessory(button) {
        const built = button.build ? button.build() : button;
        this.data.accessory = built;
        return this;
    }

    setThumbnailAccessory(thumbnail) {
        const built = thumbnail.build ? thumbnail.build() : thumbnail;
        this.data.accessory = built;
        return this;
    }

    build() {
        if (this.data.components.length === 0) {
            throw new Error('Section must have at least one TextDisplay');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
