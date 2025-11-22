const XLSX = require('xlsx');
const fs = require('fs');

const wb = XLSX.readFile('archivoPNP.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(ws, { raw: false });

// Buscar columnas específicas
const firstRow = data[0];
const columns = Object.keys(firstRow);

console.log('\n🔍 BÚSQUEDA DE COLUMNAS CLAVE:\n');

// Buscar N° Documento
const docColumns = columns.filter(c => c.toLowerCase().includes('documento') || c.toLowerCase().includes('doc'));
console.log('📄 Columnas de DOCUMENTO:');
docColumns.forEach(col => {
    console.log(`  - "${col}" → Valor ejemplo: ${firstRow[col]}`);
});

// Buscar Unidad Policial
const unidadColumns = columns.filter(c => c.toLowerCase().includes('unidad'));
console.log('\n👮 Columnas de UNIDAD:');
unidadColumns.forEach(col => {
    console.log(`  - "${col}" → Valor ejemplo: ${firstRow[col]}`);
});

// Buscar fechas
const fechaColumns = columns.filter(c => c.toLowerCase().includes('fecha'));
console.log('\n📅 Columnas de FECHA:');
fechaColumns.forEach(col => {
    console.log(`  - "${col}" → Valor ejemplo: ${firstRow[col]}`);
});

console.log('\n📋 TODAS LAS COLUMNAS:\n');
columns.forEach((col, i) => {
    console.log(`${i + 1}. "${col}"`);
});

// Guardar en archivo
fs.writeFileSync('column_mapping.json', JSON.stringify({
    allColumns: columns,
    documentColumns: docColumns,
    unidadColumns: unidadColumns,
    fechaColumns: fechaColumns,
    sampleRow: firstRow
}, null, 2));

console.log('\n✅ Datos guardados en column_mapping.json\n');
