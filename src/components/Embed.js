export class Embed {
    constructor() {
        this.data = {};
    }

    title(title) {
        if (title && title.length > 256) {
            throw new Error('Embed title cannot exceed 256 characters');
        }
        this.data.title = title;
        return this;
    }

    description(description) {
        if (description && description.length > 4096) {
            throw new Error('Embed description cannot exceed 4096 characters');
        }
        this.data.description = description;
        return this;
    }

    color(color) {
        if (typeof color === 'string') {
            this.data.color = parseInt(color.replace('#', ''), 16);
        } else {
            this.data.color = color;
        }
        return this;
    }

    url(url) {
        this.data.url = url;
        return this;
    }

    timestamp(timestamp) {
        this.data.timestamp = timestamp || new Date().toISOString();
        return this;
    }

    footer(text, iconURL) {
        if (text && text.length > 2048) {
            throw new Error('Footer text cannot exceed 2048 characters');
        }
        this.data.footer = { text };
        if (iconURL) {
            this.data.footer.icon_url = iconURL;
        }
        return this;
    }

    image(url) {
        this.data.image = { url };
        return this;
    }

    thumbnail(url) {
        this.data.thumbnail = { url };
        return this;
    }

    author(name, iconURL, url) {
        if (name && name.length > 256) {
            throw new Error('Author name cannot exceed 256 characters');
        }
        this.data.author = { name };
        if (iconURL) {
            this.data.author.icon_url = iconURL;
        }
        if (url) {
            this.data.author.url = url;
        }
        return this;
    }

    addField(name, value, inline = false) {
        if (!this.data.fields) {
            this.data.fields = [];
        }
        if (this.data.fields.length >= 25) {
            throw new Error('Embed cannot have more than 25 fields');
        }
        if (name && name.length > 256) {
            throw new Error('Field name cannot exceed 256 characters');
        }
        if (value && value.length > 1024) {
            throw new Error('Field value cannot exceed 1024 characters');
        }
        this.data.fields.push({ name, value, inline });
        return this;
    }

    addFields(...fields) {
        fields.forEach(field => {
            this.addField(field.name, field.value, field.inline);
        });
        return this;
    }

    setFields(fields) {
        this.data.fields = [];
        return this.addFields(...fields);
    }

    build() {
        return this.data;
    }

    toJSON() {
        return this.data;
    }
}
