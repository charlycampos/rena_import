const XLSX = require('xlsx');
const Database = require('better-sqlite3');
const path = require('path');

const excelPath = path.join(__dirname, 'Plantilla Importar - PNP menos.xlsx');
const dbPath = path.join(__dirname, 'sqlite.db');

console.log('📊 Extrayendo delitos con códigos del Excel...\n');

// Leer Excel
const workbook = XLSX.readFile(excelPath);
const datosSheet = workbook.Sheets['Datos'];
const data = XLSX.utils.sheet_to_json(datosSheet);

// Extraer delitos únicos con códigos
const delitosMap = new Map();

data.forEach(row => {
    const delito = row['DELITOS'];
    const codigo = row['Codigo'];

    if (delito && delito.trim() && delito !== 'DELITOS') {
        const delitoNorm = delito.trim();
        if (!delitosMap.has(delitoNorm) && codigo) {
            delitosMap.set(delitoNorm, String(codigo).trim());
        }
    }
});

console.log(`✅ Encontrados ${delitosMap.size} delitos únicos con códigos\n`);

// Mostrar primeros 10
console.log('Primeros 10 delitos:');
let count = 0;
for (const [delito, codigo] of delitosMap.entries()) {
    if (count++ < 10) {
        console.log(`  ${codigo} → ${delito}`);
    }
}

// Conectar a BD
const db = new Database(dbPath);

console.log('\n🔄 Actualizando base de datos...\n');

// Preparar statement
const updateStmt = db.prepare('UPDATE catalog_delitos SET codigo = ? WHERE nombre = ?');
const insertStmt = db.prepare('INSERT OR IGNORE INTO catalog_delitos (nombre, codigo, activo) VALUES (?, ?, 1)');

let updated = 0;
let inserted = 0;
let notFound = 0;

// Actualizar registros existentes
for (const [delito, codigo] of delitosMap.entries()) {
    // Intentar actualizar
    const result = updateStmt.run(codigo, delito);

    if (result.changes > 0) {
        updated++;
    } else {
        // Si no existe, insertar
        try {
            insertStmt.run(delito, codigo);
            inserted++;
        } catch (e) {
            notFound++;
        }
    }
}

console.log(`✅ Actualizados: ${updated} delitos`);
console.log(`✅ Insertados: ${inserted} delitos nuevos`);
if (notFound > 0) console.log(`⚠️  No procesados: ${notFound}`);

// Verificar algunos registros
console.log('\n📋 Verificando registros actualizados...');
const verify = db.prepare('SELECT nombre, codigo FROM catalog_delitos WHERE codigo IS NOT NULL LIMIT 5').all();
verify.forEach(row => {
    console.log(`  ${row.codigo} → ${row.nombre}`);
});

// Estadísticas finales
const stats = db.prepare(`
    SELECT
        COUNT(*) as total,
        SUM(CASE WHEN codigo IS NOT NULL AND codigo != '' THEN 1 ELSE 0 END) as con_codigo,
        SUM(CASE WHEN codigo IS NULL OR codigo = '' THEN 1 ELSE 0 END) as sin_codigo
    FROM catalog_delitos
`).get();

console.log('\n📊 ESTADÍSTICAS FINALES:');
console.log(`   Total delitos en BD: ${stats.total}`);
console.log(`   Con código: ${stats.con_codigo}`);
console.log(`   Sin código: ${stats.sin_codigo}`);

db.close();
console.log('\n✅ Proceso completado!');
