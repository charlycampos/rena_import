const XLSX = require('xlsx');
const Database = require('better-sqlite3');

console.log('=== LEYENDO PLANTILLA EXCEL ===\n');

const workbook = XLSX.readFile('Plantilla Importar - PNP menos.xlsx');
console.log('Hojas disponibles:', workbook.SheetNames);

// Leer cada hoja
workbook.SheetNames.forEach(sheetName => {
    console.log(`\n📄 HOJA: ${sheetName}`);
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    console.log(`Total filas: ${data.length}`);
    if (data.length > 0) {
        console.log('Columnas:', Object.keys(data[0]));
        console.log('\nPrimeras 3 filas:');
        console.table(data.slice(0, 3));
    }
});
