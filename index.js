require('dotenv').config();
const { Client, Collection, GatewayIntentBits } = require('discord.js');
const fs = require('fs');

// Create client with the MessageContent intent enabled
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent // <-- Needed to read message content
  ]
});

// Reply when the bot is mentioned
client.on('messageCreate', async message => {
  if (message.author.bot) return;

  if (message.mentions.has(client.user)) {
    await message.reply(`${message.author}, you're ass 😄`);
  }
});

// Commands setup
client.commands = new Collection();
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  if (!command.data || !command.execute) {
    console.log(`❌ ${file} missing data or execute`);
    continue;
  }
  client.commands.set(command.data.name, command);
}

// Ready event
client.once('ready', () => {
  console.log(`🤖 Bot online: ${client.user.tag}`);
});

// Slash commands handler
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    await interaction.reply({ content: 'Error executing command', ephemeral: true });
  }
});

// Auto role for new members
client.on('guildMemberAdd', member => {
  const role = member.guild.roles.cache.find(r => r.name === 'Member');
  if (role) member.roles.add(role).catch(console.error);
});

// Login
client.login(process.env.TOKEN);