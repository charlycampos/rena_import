const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'Plantilla Importar - PNP menos.xlsx');
const workbook = XLSX.readFile(filePath);

console.log('HOJAS DISPONIBLES:');
workbook.SheetNames.forEach((name, idx) => {
    console.log(`  ${idx + 1}. ${name}`);
});

// Intentar leer cada hoja
workbook.SheetNames.forEach(sheetName => {
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    console.log(`\n========== HOJA: ${sheetName} ==========`);
    console.log(`Filas: ${data.length}`);

    if (data.length > 0) {
        console.log('Columnas:', Object.keys(data[0]));
        if (data.length <= 5) {
            console.log('Datos:', JSON.stringify(data, null, 2));
        }
    }
});
