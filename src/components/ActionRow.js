export class ActionRow {
    constructor() {
        this.data = {
            type: 1,
            components: []
        };
    }

    addButton(button) {
        if (this.data.components.length >= 5) {
            throw new Error('Action row cannot have more than 5 buttons');
        }
        if (this.data.components.some(c => c.type === 3)) {
            throw new Error('Cannot mix buttons and select menus in the same action row');
        }
        this.data.components.push(button.build ? button.build() : button);
        return this;
    }

    addButtons(...buttons) {
        buttons.forEach(button => this.addButton(button));
        return this;
    }

    addSelectMenu(selectMenu) {
        if (this.data.components.length > 0) {
            throw new Error('Action row can only contain one select menu');
        }
        this.data.components.push(selectMenu.build ? selectMenu.build() : selectMenu);
        return this;
    }

    addComponent(component) {
        const builtComponent = component.build ? component.build() : component;

        if (builtComponent.type === 2) {
            return this.addButton(component);
        } else if (builtComponent.type === 3 || builtComponent.type === 4) {
            return this.addSelectMenu(component);
        }

        this.data.components.push(builtComponent);
        return this;
    }

    build() {
        return this.data;
    }

    toJSON() {
        return this.data;
    }
}
