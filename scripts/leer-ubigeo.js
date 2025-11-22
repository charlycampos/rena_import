const XLSX = require('xlsx');
const fs = require('fs');

console.log('=== LEYENDO ubigeo.xlsx ===\n');

const workbook = XLSX.readFile('ubigeo.xlsx');
console.log('Hojas disponibles:', workbook.SheetNames.join(', '));

// Leer la primera hoja
const sheetName = workbook.SheetNames[0];
console.log(`\nLeyendo hoja: "${sheetName}"`);

const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet);

console.log(`Total filas: ${data.length}`);
console.log('\nColumnas:', Object.keys(data[0] || {}).join(', '));

console.log('\nPrimeras 10 filas:');
data.slice(0, 10).forEach((row, i) => {
    console.log(`${i + 1}:`, JSON.stringify(row));
});

console.log('\nÚltimas 5 filas:');
data.slice(-5).forEach((row, i) => {
    console.log(`${data.length - 4 + i}:`, JSON.stringify(row));
});

// Guardar a JSON
fs.writeFileSync('ubigeo-data.json', JSON.stringify(data, null, 2), 'utf8');
console.log('\n✅ Datos exportados a ubigeo-data.json');
