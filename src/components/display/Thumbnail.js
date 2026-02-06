export class Thumbnail {
    constructor() {
        this.data = {
            type: 11,
            media: {}
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    url(url) {
        this.data.media.url = url;
        return this;
    }

    description(description) {
        this.data.media.description = description;
        return this;
    }

    spoiler(spoiler = true) {
        this.data.spoiler = spoiler;
        return this;
    }

    build() {
        if (!this.data.media.url) {
            throw new Error('Thumbnail must have a URL');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
