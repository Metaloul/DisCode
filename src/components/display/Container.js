export class Container {
    constructor() {
        this.data = {
            type: 17,
            components: []
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    accentColor(color) {
        if (typeof color === 'string') {
            this.data.accent_color = parseInt(color.replace('#', ''), 16);
        } else {
            this.data.accent_color = color;
        }
        return this;
    }

    spoiler(spoiler = true) {
        this.data.spoiler = spoiler;
        return this;
    }

    addTextDisplay(textDisplay) {
        const built = textDisplay.build ? textDisplay.build() : textDisplay;
        this.data.components.push(built);
        return this;
    }

    addTextDisplays(...textDisplays) {
        textDisplays.forEach(td => this.addTextDisplay(td));
        return this;
    }

    addSection(section) {
        const built = section.build ? section.build() : section;
        this.data.components.push(built);
        return this;
    }

    addSections(...sections) {
        sections.forEach(s => this.addSection(s));
        return this;
    }

    addActionRow(actionRow) {
        const built = actionRow.build ? actionRow.build() : actionRow;
        this.data.components.push(built);
        return this;
    }

    addActionRows(...actionRows) {
        actionRows.forEach(ar => this.addActionRow(ar));
        return this;
    }

    addSeparator(separator) {
        const built = separator.build ? separator.build() : separator;
        this.data.components.push(built);
        return this;
    }

    addSeparators(...separators) {
        separators.forEach(s => this.addSeparator(s));
        return this;
    }

    addMediaGallery(mediaGallery) {
        const built = mediaGallery.build ? mediaGallery.build() : mediaGallery;
        this.data.components.push(built);
        return this;
    }

    addFile(file) {
        const built = file.build ? file.build() : file;
        this.data.components.push(built);
        return this;
    }

    addFiles(...files) {
        files.forEach(f => this.addFile(f));
        return this;
    }

    addComponent(component) {
        const built = component.build ? component.build() : component;
        this.data.components.push(built);
        return this;
    }

    addComponents(...components) {
        components.forEach(c => this.addComponent(c));
        return this;
    }

    build() {
        return this.data;
    }

    toJSON() {
        return this.data;
    }
}
