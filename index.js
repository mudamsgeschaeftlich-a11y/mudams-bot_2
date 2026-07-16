const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

const WELCOME_CHANNEL_ID = "1526951018527457431";

client.once("ready", () => {
    console.log(`${client.user.tag} ist online!`);
});

client.on("guildMemberAdd", (member) => {
    const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);

    if (!channel) return;

    channel.send(`🎉 Willkommen ${member}! Du hast dich zu Mudams gesetzt.`);
});

client.login(process.env.TOKEN);