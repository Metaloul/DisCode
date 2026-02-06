import { ApplicationCommandOptionType } from 'discord.js';

export const ParamType = {
    STRING: ApplicationCommandOptionType.String,
    INTEGER: ApplicationCommandOptionType.Integer,
    BOOLEAN: ApplicationCommandOptionType.Boolean,
    USER: ApplicationCommandOptionType.User,
    CHANNEL: ApplicationCommandOptionType.Channel,
    ROLE: ApplicationCommandOptionType.Role,
    MENTIONABLE: ApplicationCommandOptionType.Mentionable,
    NUMBER: ApplicationCommandOptionType.Number,
    ATTACHMENT: ApplicationCommandOptionType.Attachment,
    SUBCOMMAND: ApplicationCommandOptionType.Subcommand,
    SUBCOMMAND_GROUP: ApplicationCommandOptionType.SubcommandGroup
};

export const ChannelType = {
    GUILD_TEXT: 0,
    DM: 1,
    GUILD_VOICE: 2,
    GROUP_DM: 3,
    GUILD_CATEGORY: 4,
    GUILD_ANNOUNCEMENT: 5,
    ANNOUNCEMENT_THREAD: 10,
    PUBLIC_THREAD: 11,
    PRIVATE_THREAD: 12,
    GUILD_STAGE_VOICE: 13,
    GUILD_DIRECTORY: 14,
    GUILD_FORUM: 15,
    GUILD_MEDIA: 16
};
