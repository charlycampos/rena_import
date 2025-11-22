const fs = require('fs');
const data = JSON.parse(fs.readFileSync('catalogs_extracted.json', 'utf-8'));

console.log('Buscando columnas relacionadas con PAIS:\n');

Object.keys(data).forEach(key => {
    if (key.toLowerCase().includes('pais') || key.toLowerCase().includes('país')) {
        console.log(`✓ "${key}": ${data[key].length} registros`);
        console.log(`  Primeros 5: ${data[key].slice(0, 5).join(', ')}\n`);
    }
});

console.log('\n--- TODOS LOS NOMBRES DE CATÁLOGOS ---\n');
Object.keys(data).forEach((key, idx) => {
    console.log(`${idx + 1}. "${key}" (${data[key].length} registros)`);
});
