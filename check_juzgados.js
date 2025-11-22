const XLSX = require('xlsx');

const wb = XLSX.readFile('juzgados.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(ws);

console.log('Total rows:', data.length);

// Verificar si hay valores nulos
const nullNames = data.filter(row => !row['Dependencias del PJ']);
console.log('Rows with null names:', nullNames.length);
if (nullNames.length > 0) {
    console.log('First null name row:', nullNames[0]);
}

// Verificar columnas
console.log('\nSample row:', data[0]);
