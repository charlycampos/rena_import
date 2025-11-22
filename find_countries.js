const fs = require('fs');
const data = JSON.parse(fs.readFileSync('catalogs_extracted.json', 'utf-8'));

console.log('📋 Columnas que contienen "país" o "nacionalidad":\n');

Object.keys(data).forEach((key, idx) => {
    const keyLower = key.toLowerCase();
    if (keyLower.includes('país') || keyLower.includes('pais') || keyLower.includes('nacion')) {
        console.log(`${idx + 1}. "${key}" → ${data[key].length} registros`);
        console.log(`   Primeros 5: ${data[key].slice(0, 5).join(', ')}\n`);
    }
});
