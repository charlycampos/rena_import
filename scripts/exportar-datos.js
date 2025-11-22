const XLSX = require('xlsx');
const fs = require('fs');

const workbook = XLSX.readFile('Plantilla Importar - PNP menos.xlsx');
const sheet = workbook.Sheets['Datos'];
const data = XLSX.utils.sheet_to_json(sheet);

console.log(`Total de filas en 'Datos': ${data.length}`);
console.log('Primeras 10 filas:');
data.slice(0, 10).forEach((row, i) => {
    console.log(`${i + 1}:`, JSON.stringify(row));
});

// Guardar a archivo JSON para inspección
fs.writeFileSync('datos-excel.json', JSON.stringify(data, null, 2), 'utf8');
console.log('\n✅ Datos exportados a datos-excel.json');
