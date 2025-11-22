const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'Plantilla Importar - PNP menos.xlsx');
const workbook = XLSX.readFile(filePath);

console.log('=== HOJAS DISPONIBLES ===');
console.log(workbook.SheetNames);
console.log('\n');

// Inspeccionar TODAS las hojas
workbook.SheetNames.forEach(sheetName => {
    console.log(`\n========== HOJA: "${sheetName}" ==========`);
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    console.log(`Total de registros: ${data.length}`);

    if (data.length > 0) {
        console.log('\nColumnas disponibles:');
        console.log(Object.keys(data[0]));

        // Si es una hoja de catálogo, mostrar más detalles
        if (sheetName.toLowerCase().includes('delito') ||
            sheetName.toLowerCase().includes('modalidad') ||
            sheetName.toLowerCase().includes('catalogo') ||
            sheetName.toLowerCase().includes('catálogo')) {

            console.log(`\nPrimeros 10 registros de "${sheetName}":`);
            console.log(JSON.stringify(data.slice(0, 10), null, 2));

            // Verificar si hay códigos
            const tieneCodigoDel = data.some(row => row['COD DEL'] || row['COD_DEL'] || row['CODIGO'] || row['COD']);
            console.log(`\n¿Tiene códigos?: ${tieneCodigoDel ? 'SÍ' : 'NO'}`);
        } else {
            console.log(`\nPrimeros 3 registros:`);
            console.log(JSON.stringify(data.slice(0, 3), null, 2));
        }
    }
});
