export class MediaGalleryItem {
    constructor() {
        this.data = {
            media: {}
        };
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
            throw new Error('MediaGalleryItem must have a URL');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}

export class MediaGallery {
    constructor() {
        this.data = {
            type: 12,
            items: []
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    addItem(item) {
        if (this.data.items.length >= 10) {
            throw new Error('MediaGallery can have at most 10 items');
        }
        const built = item.build ? item.build() : item;
        this.data.items.push(built);
        return this;
    }

    addItems(...items) {
        items.forEach(item => this.addItem(item));
        return this;
    }

    build() {
        if (this.data.items.length === 0) {
            throw new Error('MediaGallery must have at least one item');
        }
        return this.data;
    }

    toJSON() {
        return this.build();
    }
}
