const XLSX = require('xlsx');

const workbook = XLSX.readFile('unidad policial.xlsx');
console.log('📊 Hojas en el archivo:', workbook.SheetNames, '\n');

workbook.SheetNames.forEach(sheetName => {
    console.log('='.repeat(70));
    console.log(`📄 Analizando hoja: "${sheetName}"`);
    console.log('='.repeat(70));

    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { defval: null });

    console.log(`Total de filas: ${data.length}`);

    if (data.length > 0) {
        console.log('\n📋 Columnas:');
        const columns = Object.keys(data[0]);
        columns.forEach(col => console.log(`   - ${col}`));

        console.log('\n📝 Primera fila (ejemplo):');
        console.log(JSON.stringify(data[0], null, 2));

        console.log('\n📝 Fila 10 (ejemplo):');
        if (data[10]) {
            console.log(JSON.stringify(data[10], null, 2));
        }
    }
    console.log('');
});
