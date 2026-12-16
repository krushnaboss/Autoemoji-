const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const TARGET_IDS = [
    '1346495357172842648',
    '1390302774570520657'
];

const EMOJI = '<a:crown:1582643241574989924>';

client.once('clientReady', () => {
    console.log('Bot Online: ' + client.user.tag);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const tagged = TARGET_IDS.some(id =>
        message.mentions.users.has(id)
    );

    if (tagged) {
        try {
            await message.react(EMOJI);
            console.log('Crown reaction added!');
        } catch (error) {
            console.error('Reaction failed:', error.message);
        }
    }
});

client.login(process.env.DISCORD_TOKEN);
