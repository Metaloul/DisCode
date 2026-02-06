import { ApplicationCommandType } from 'discord.js';

export class UserCommand {
    constructor(name) {
        this.data = {
            name: name,
            type: ApplicationCommandType.User
        };
        this.handler = null;
    }

    setDefaultMemberPermissions(permissions) {
        this.data.default_member_permissions = permissions ? permissions.toString() : null;
        return this;
    }

    setDMPermission(enabled = true) {
        this.data.dm_permission = enabled;
        return this;
    }

    onExecute(handler) {
        this.handler = handler;
        return this;
    }

    toJSON() {
        return this.data;
    }
}

export class MessageCommand {
    constructor(name) {
        this.data = {
            name: name,
            type: ApplicationCommandType.Message
        };
        this.handler = null;
    }

    setDefaultMemberPermissions(permissions) {
        this.data.default_member_permissions = permissions ? permissions.toString() : null;
        return this;
    }

    setDMPermission(enabled = true) {
        this.data.dm_permission = enabled;
        return this;
    }

    onExecute(handler) {
        this.handler = handler;
        return this;
    }

    toJSON() {
        return this.data;
    }
}
