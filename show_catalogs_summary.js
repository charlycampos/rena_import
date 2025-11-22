const fs = require('fs');
const path = require('path');

const catalogsPath = path.join(__dirname, 'catalogs_extracted.json');
const catalogs = JSON.parse(fs.readFileSync(catalogsPath, 'utf-8'));

console.log('📊 RESUMEN DE CATÁLOGOS EXTRAÍDOS\n');
console.log('═'.repeat(60));

Object.keys(catalogs).forEach((catalogName, idx) => {
    const items = catalogs[catalogName];
    console.log(`\n${idx + 1}. ${catalogName}`);
    console.log(`   📝 Total registros: ${items.length}`);
    console.log(`   📋 Primeros 3:`);
    items.slice(0, 3).forEach((item, i) => {
        console.log(`      ${i + 1}) ${item}`);
    });
    if (items.length > 3) {
        console.log(`      ... y ${items.length - 3} más`);
    }
});

console.log('\n' + '═'.repeat(60));
console.log(`\n✅ Total de catálogos: ${Object.keys(catalogs).length}`);
