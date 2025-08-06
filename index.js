

const {Client} = require('discord.js-selfbot-v13');

require('dotenv').config();

const client = new Client({
  checkUpdate: false });


client.on('ready', async () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

const CHANNEL_ID = '1401116191442997271';

// Listen for new members joining
client.on('guildMemberAdd', async (member) => {
  const channel = await client.channels.fetch(CHANNEL_ID);

  if (!channel) {
    console.log('❌ Channel not found!');
    return;
  }

  const message = `
        🔔 **New Member Joined**
        👤 **Username:** ${member.user.tag}
        🆔 **ID:** ${member.id}
        🏠 **Guild:** ${member.guild.name}
        `;

  try {
    await channel.send(message);
    console.log(`✅ Sent join info to channel ${CHANNEL_ID}`);
  } catch (err) {
    console.error('❌ Failed to send message:', err);
  }
});

client.login(process.env.DISCORD_TOKEN);