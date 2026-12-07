
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Bot aktif sebagai ${client.user.tag}!`);
});

client.on('guildMemberAdd', async (member) => {
  const channel = member.guild.systemChannel;

  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor('#5865F2')
    .setTitle('Selamat Datang!')
    .setDescription(`Halo ${member}, selamat datang di **${member.guild.name}**!`)
    .setThumbnail(member.user.displayAvatarURL())
    .setTimestamp();

  channel.send({ embeds: [embed] });
});

client.login(process.env.DISCORD_TOKEN);
