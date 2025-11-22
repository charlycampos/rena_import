const fs = require('fs');

const data = JSON.parse(fs.readFileSync('catalogs_extracted.json', 'utf-8'));
const tableNames = Object.keys(data);

console.log('\n📋 NOMBRES DE LAS TABLAS MAESTRAS:\n');
console.log('═'.repeat(50));

tableNames.forEach((name, idx) => {
    const count = data[name].length;
    console.log(`${(idx + 1).toString().padStart(2)}. ${name.padEnd(35)} (${count} registros)`);
});

console.log('═'.repeat(50));
console.log(`\n✅ Total: ${tableNames.length} tablas\n`);
