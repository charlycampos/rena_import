const XLSX = require('xlsx');

const wb = XLSX.readFile('archivoPNP.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(ws);

console.log('\n📋 COLUMNAS EXACTAS DEL EXCEL:\n');
Object.keys(data[0]).forEach((key, i) => {
    console.log(`${i + 1}. "${key}"`);
});

console.log('\n📊 PRIMER REGISTRO COMPLETO:\n');
console.log(JSON.stringify(data[0], null, 2));
