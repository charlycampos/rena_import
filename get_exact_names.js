const fs = require('fs');

const data = JSON.parse(fs.readFileSync('catalogs_extracted.json', 'utf-8'));
const tableNames = Object.keys(data);

console.log('Tablas encontradas:', tableNames.length);
console.log('\nNombres:');
tableNames.forEach((name, idx) => {
    console.log(`"${name}",`);
});
