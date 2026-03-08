// check-duplicates.js
const fs = require('fs');

const commands = fs.readdirSync('./commands').filter(f => f.endsWith('.js'));

const names = [];

for (const file of commands) {
  const command = require(`./commands/${file}`);
  if (command.data && command.data.name) {
    names.push(command.data.name);
  } else {
    console.log(`${file} is missing a valid data.name`);
  }
}

const duplicates = names.filter((name, index) => names.indexOf(name) !== index);

if (duplicates.length > 0) {
  console.log('Duplicate command names:', duplicates);
} else {
  console.log('No duplicate command names found.');
}