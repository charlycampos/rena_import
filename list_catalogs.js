const fs = require('fs');
const path = require('path');

const catalogsPath = path.join(__dirname, 'catalogs_extracted.json');
const catalogs = JSON.parse(fs.readFileSync(catalogsPath, 'utf-8'));

console.log('CATALOGOS EXTRAIDOS:\n');

Object.keys(catalogs).forEach((catalogName, idx) => {
    const items = catalogs[catalogName];
    console.log(`${idx + 1}. ${catalogName} (${items.length} registros)`);
});
