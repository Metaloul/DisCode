export class TextDisplay {
    constructor() {
        this.data = {
            type: 10
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    content(content) {
        this.data.content = content;
        return this;
    }

    build() {
        if (!this.data.content) {
            throw new Error('TextDisplay must have content');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
