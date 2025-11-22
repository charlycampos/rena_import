const XLSX = require('xlsx');
const Database = require('better-sqlite3');

console.log('🔄 Iniciando actualización de catalog_unidad_policial...\n');

// Leer archivo Excel
const workbook = XLSX.readFile('unidad policial.xlsx');
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet, { defval: null });

console.log(`📊 Total de unidades policiales en Excel: ${data.length}\n`);

// Conectar a la base de datos
const db = new Database('sqlite.db');

// Preparar statements
const updateStmt = db.prepare('UPDATE catalog_unidad_policial SET codigo = ? WHERE nombre = ?');
const insertStmt = db.prepare('INSERT INTO catalog_unidad_policial (nombre, codigo, activo) VALUES (?, ?, 1)');
const checkStmt = db.prepare('SELECT id, nombre, codigo FROM catalog_unidad_policial WHERE nombre = ?');

let updated = 0;
let inserted = 0;
let errors = [];
let skipped = 0;

console.log('📝 Procesando unidades policiales...\n');

const updateUnidades = db.transaction(() => {
    for (let i = 0; i < data.length; i++) {
        const row = data[i];

        // Obtener nombre y código de las columnas
        const nombre = row['Unidad Policial'] || row['UNIDAD POLICIAL'] || row['unidad_policial'];
        const codigo = row['Código'] || row['CODIGO'] || row['codigo'] || row['Codigo'];

        if (!nombre) {
            skipped++;
            console.log(`   ⚠️  Fila ${i + 1}: Sin nombre, omitida`);
            continue;
        }

        // Limpiar el nombre (trim)
        const nombreLimpio = nombre.trim();
        const codigoLimpio = codigo ? codigo.toString().trim() : null;

        if (!codigoLimpio) {
            skipped++;
            console.log(`   ⚠️  ${nombreLimpio}: Sin código, omitida`);
            continue;
        }

        try {
            // Verificar si ya existe
            const existing = checkStmt.get(nombreLimpio);

            if (existing) {
                // Actualizar el código
                const result = updateStmt.run(codigoLimpio, nombreLimpio);
                if (result.changes > 0) {
                    updated++;
                    console.log(`   ✓ Actualizado: ${nombreLimpio.padEnd(40)} → ${codigoLimpio}`);
                }
            } else {
                // Insertar nuevo
                insertStmt.run(nombreLimpio, codigoLimpio);
                inserted++;
                console.log(`   + Insertado: ${nombreLimpio.padEnd(40)} → ${codigoLimpio}`);
            }
        } catch (error) {
            errors.push({ nombre: nombreLimpio, error: error.message });
            console.log(`   ✗ Error: ${nombreLimpio} - ${error.message}`);
        }
    }
});

try {
    updateUnidades();

    console.log('\n' + '='.repeat(70));
    console.log('📊 RESUMEN DE ACTUALIZACIÓN');
    console.log('='.repeat(70));
    console.log(`✅ Unidades actualizadas: ${updated}`);
    console.log(`➕ Unidades insertadas: ${inserted}`);
    console.log(`⚠️  Filas omitidas: ${skipped}`);
    console.log(`❌ Errores: ${errors.length}`);

    if (errors.length > 0) {
        console.log('\n⚠️  ERRORES ENCONTRADOS:');
        errors.forEach(err => {
            console.log(`   - ${err.nombre}: ${err.error}`);
        });
    }

    // Verificar unidades sin código
    const sinCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_unidad_policial WHERE codigo IS NULL').get();
    console.log(`\n📋 Unidades sin código: ${sinCodigo.count}`);

    if (sinCodigo.count > 0) {
        console.log('\n🔍 Unidades sin código (primeras 10):');
        const unidadesSinCodigo = db.prepare('SELECT nombre FROM catalog_unidad_policial WHERE codigo IS NULL ORDER BY nombre LIMIT 10').all();
        unidadesSinCodigo.forEach(u => console.log(`     - ${u.nombre}`));
        if (sinCodigo.count > 10) {
            console.log(`     ... y ${sinCodigo.count - 10} más`);
        }
    }

    // Mostrar estadísticas finales
    const totalDB = db.prepare('SELECT COUNT(*) as count FROM catalog_unidad_policial').get();
    const conCodigoDB = db.prepare('SELECT COUNT(*) as count FROM catalog_unidad_policial WHERE codigo IS NOT NULL').get();

    console.log('\n📊 ESTADÍSTICAS FINALES:');
    console.log(`   Total de unidades en DB: ${totalDB.count}`);
    console.log(`   Unidades con código: ${conCodigoDB.count}`);
    console.log(`   Porcentaje completado: ${((conCodigoDB.count / totalDB.count) * 100).toFixed(1)}%`);

    console.log('\n✅ Proceso completado exitosamente');
    console.log('='.repeat(70));

} catch (error) {
    console.error('\n❌ Error durante el proceso:', error);
} finally {
    db.close();
}
