import { ParamType } from './ParameterTypes.js';

export class SlashCommand {
    constructor(name) {
        this.data = {
            name: name,
            description: '',
            options: []
        };
        this.handler = null;
        this.autocompleteHandler = null;
    }

    description(desc) {
        this.data.description = desc;
        return this;
    }

    setDefaultMemberPermissions(permissions) {
        this.data.default_member_permissions = permissions ? permissions.toString() : null;
        return this;
    }

    setDMPermission(enabled = true) {
        this.data.dm_permission = enabled;
        return this;
    }

    setNSFW(enabled = true) {
        this.data.nsfw = enabled;
        return this;
    }

    addParam(name, type, description, required = false) {
        const option = {
            name: name,
            type: type,
            description: description,
            required: required
        };
        this.data.options.push(option);
        return new ParameterBuilder(this, option);
    }

    stringParam(name, description, required = false) {
        return this.addParam(name, ParamType.STRING, description, required);
    }

    integerParam(name, description, required = false) {
        return this.addParam(name, ParamType.INTEGER, description, required);
    }

    numberParam(name, description, required = false) {
        return this.addParam(name, ParamType.NUMBER, description, required);
    }

    booleanParam(name, description, required = false) {
        return this.addParam(name, ParamType.BOOLEAN, description, required);
    }

    userParam(name, description, required = false) {
        return this.addParam(name, ParamType.USER, description, required);
    }

    channelParam(name, description, required = false) {
        return this.addParam(name, ParamType.CHANNEL, description, required);
    }

    roleParam(name, description, required = false) {
        return this.addParam(name, ParamType.ROLE, description, required);
    }

    mentionableParam(name, description, required = false) {
        return this.addParam(name, ParamType.MENTIONABLE, description, required);
    }

    attachmentParam(name, description, required = false) {
        return this.addParam(name, ParamType.ATTACHMENT, description, required);
    }

    subcommand(name, description, builder) {
        const subCmd = {
            name: name,
            type: ParamType.SUBCOMMAND,
            description: description,
            options: []
        };

        if (builder) {
            const subBuilder = new SubcommandBuilder(subCmd);
            builder(subBuilder);
        }

        this.data.options.push(subCmd);
        return this;
    }

    subcommandGroup(name, description, builder) {
        const group = {
            name: name,
            type: ParamType.SUBCOMMAND_GROUP,
            description: description,
            options: []
        };

        if (builder) {
            const groupBuilder = new SubcommandGroupBuilder(group);
            builder(groupBuilder);
        }

        this.data.options.push(group);
        return this;
    }

    onExecute(callback) {
        this.handler = callback;
        return this;
    }

    onAutocomplete(callback) {
        this.autocompleteHandler = callback;
        return this;
    }

    toJSON() {
        return this.data;
    }
}

class ParameterBuilder {
    constructor(command, option) {
        this.command = command;
        this.option = option;
    }

    choices(...choices) {
        this.option.choices = choices.map(choice => {
            if (typeof choice === 'object') {
                return choice;
            }
            return { name: choice, value: choice };
        });
        return this;
    }

    minValue(min) {
        this.option.min_value = min;
        return this;
    }

    maxValue(max) {
        this.option.max_value = max;
        return this;
    }

    minLength(min) {
        this.option.min_length = min;
        return this;
    }

    maxLength(max) {
        this.option.max_length = max;
        return this;
    }

    channelTypes(...types) {
        this.option.channel_types = types;
        return this;
    }

    autocomplete() {
        this.option.autocomplete = true;
        return this;
    }

    done() {
        return this.command;
    }

    stringParam(...args) {
        return this.command.stringParam(...args);
    }

    integerParam(...args) {
        return this.command.integerParam(...args);
    }

    numberParam(...args) {
        return this.command.numberParam(...args);
    }

    booleanParam(...args) {
        return this.command.booleanParam(...args);
    }

    userParam(...args) {
        return this.command.userParam(...args);
    }

    channelParam(...args) {
        return this.command.channelParam(...args);
    }

    roleParam(...args) {
        return this.command.roleParam(...args);
    }

    mentionableParam(...args) {
        return this.command.mentionableParam(...args);
    }

    attachmentParam(...args) {
        return this.command.attachmentParam(...args);
    }

    subcommand(...args) {
        return this.command.subcommand(...args);
    }

    subcommandGroup(...args) {
        return this.command.subcommandGroup(...args);
    }

    onExecute(...args) {
        return this.command.onExecute(...args);
    }

    onAutocomplete(...args) {
        return this.command.onAutocomplete(...args);
    }
}

class SubcommandBuilder {
    constructor(subcommand) {
        this.subcommand = subcommand;
    }

    addParam(name, type, description, required = false) {
        const option = {
            name: name,
            type: type,
            description: description,
            required: required
        };
        this.subcommand.options.push(option);
        return new ParameterBuilder({ command: this }, option);
    }

    stringParam(name, description, required = false) {
        return this.addParam(name, ParamType.STRING, description, required);
    }

    integerParam(name, description, required = false) {
        return this.addParam(name, ParamType.INTEGER, description, required);
    }

    numberParam(name, description, required = false) {
        return this.addParam(name, ParamType.NUMBER, description, required);
    }

    booleanParam(name, description, required = false) {
        return this.addParam(name, ParamType.BOOLEAN, description, required);
    }

    userParam(name, description, required = false) {
        return this.addParam(name, ParamType.USER, description, required);
    }

    channelParam(name, description, required = false) {
        return this.addParam(name, ParamType.CHANNEL, description, required);
    }

    roleParam(name, description, required = false) {
        return this.addParam(name, ParamType.ROLE, description, required);
    }

    mentionableParam(name, description, required = false) {
        return this.addParam(name, ParamType.MENTIONABLE, description, required);
    }

    attachmentParam(name, description, required = false) {
        return this.addParam(name, ParamType.ATTACHMENT, description, required);
    }
}

class SubcommandGroupBuilder {
    constructor(group) {
        this.group = group;
    }

    subcommand(name, description, builder) {
        const subCmd = {
            name: name,
            type: ParamType.SUBCOMMAND,
            description: description,
            options: []
        };

        if (builder) {
            const subBuilder = new SubcommandBuilder(subCmd);
            builder(subBuilder);
        }

        this.group.options.push(subCmd);
        return this;
    }
}
