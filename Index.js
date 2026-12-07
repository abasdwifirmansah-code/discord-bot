
const http = require('http');
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Discord Bot is running!');
}).listen(process.env.PORT || 3000);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Bot aktif: ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  const channel = member.guild.systemChannel;
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor('#5865F2')
    .setTitle('Selamat Datang!')
    .setDescription(`Halo ${member}, selamat datang di ${member.guild.name}!`)
    .setThumbnail(member.user.displayAvatarURL());

  channel.send({ embeds: [embed] });
});

client.login(process.env.DISCORD_TOKEN);
