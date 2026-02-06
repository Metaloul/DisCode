export class File {
    constructor() {
        this.data = {
            type: 13
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    url(url) {
        this.data.url = url;
        return this;
    }

    spoiler(spoiler = true) {
        this.data.spoiler = spoiler;
        return this;
    }

    build() {
        if (!this.data.url) {
            throw new Error('File must have a URL');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
