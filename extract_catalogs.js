const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const filePath = path.join(__dirname, 'Plantilla Importar - PNP menos.xlsx');
const workbook = XLSX.readFile(filePath);

console.log('HOJAS DISPONIBLES:', workbook.SheetNames.join(', '));

// Buscar la hoja "Datos"
const datosSheet = workbook.Sheets['Datos'];

if (!datosSheet) {
    console.log('\n❌ Hoja "Datos" no encontrada');
    process.exit(1);
}

console.log('\n✅ Hoja "Datos" encontrada');

// Obtener el rango de la hoja
const range = XLSX.utils.decode_range(datosSheet['!ref']);
console.log(`Rango: ${datosSheet['!ref']}`);

// Leer todas las celdas para identificar tablas
const tables = {};
let currentTable = null;

// Recorrer columnas
for (let col = range.s.c; col <= range.e.c; col++) {
    const headerCell = datosSheet[XLSX.utils.encode_cell({ r: 0, c: col })];

    if (headerCell && headerCell.v) {
        const headerName = String(headerCell.v).trim();

        if (headerName) {
            currentTable = headerName;
            tables[currentTable] = [];

            // Leer valores de esta columna
            for (let row = 1; row <= range.e.r; row++) {
                const cell = datosSheet[XLSX.utils.encode_cell({ r: row, c: col })];
                if (cell && cell.v) {
                    const value = String(cell.v).trim();
                    if (value) {
                        tables[currentTable].push(value);
                    }
                }
            }
        }
    }
}

// Mostrar resultados
console.log('\n========== CATÁLOGOS ENCONTRADOS ==========\n');

Object.keys(tables).forEach(tableName => {
    console.log(`📋 ${tableName}`);
    console.log(`   Total de registros: ${tables[tableName].length}`);
    console.log(`   Primeros 5 valores: ${tables[tableName].slice(0, 5).join(', ')}`);
    if (tables[tableName].length > 5) {
        console.log(`   ...y ${tables[tableName].length - 5} más`);
    }
    console.log('');
});

// Guardar en JSON para referencia
const outputPath = path.join(__dirname, 'catalogs_extracted.json');
fs.writeFileSync(outputPath, JSON.stringify(tables, null, 2), 'utf-8');
console.log(`\n✅ Catálogos guardados en: ${outputPath}`);
