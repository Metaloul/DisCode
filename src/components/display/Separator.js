export const SeparatorSpacing = {
    SMALL: 1,
    LARGE: 2
};

export class Separator {
    constructor() {
        this.data = {
            type: 14,
            divider: true,
            spacing: SeparatorSpacing.SMALL
        };
    }

    id(id) {
        this.data.id = id;
        return this;
    }

    divider(divider = true) {
        this.data.divider = divider;
        return this;
    }

    spacing(spacing) {
        this.data.spacing = spacing;
        return this;
    }

    small() {
        this.data.spacing = SeparatorSpacing.SMALL;
        return this;
    }

    large() {
        this.data.spacing = SeparatorSpacing.LARGE;
        return this;
    }

    build() {
        return this.data;
    }

    toJSON() {
        return this.data;
    }
}
