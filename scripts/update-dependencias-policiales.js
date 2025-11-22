const XLSX = require('xlsx');
const Database = require('better-sqlite3');

console.log('🔄 Iniciando actualización de catalog_dependencia_policial...\n');

// Leer archivo Excel
const workbook = XLSX.readFile('unidad policial.xlsx');
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet, { defval: null });

console.log(`📊 Total de filas en Excel: ${data.length}\n`);

// Conectar a la base de datos
const db = new Database('sqlite.db');

// Preparar statements
const updateStmt = db.prepare('UPDATE catalog_dependencia_policial SET codigo = ? WHERE nombre = ?');
const insertStmt = db.prepare('INSERT INTO catalog_dependencia_policial (nombre, codigo, activo) VALUES (?, ?, 1)');
const checkStmt = db.prepare('SELECT id, nombre, codigo FROM catalog_dependencia_policial WHERE nombre = ?');

let updated = 0;
let inserted = 0;
let errors = [];
let skipped = 0;

// Usar un Set para evitar duplicados
const dependenciasUnicas = new Map();

console.log('📝 Extrayendo dependencias únicas del Excel...\n');

// Primero, extraer todas las dependencias únicas con sus códigos
for (let i = 0; i < data.length; i++) {
    const row = data[i];

    const dependencia = row['Dependencia de la PNP'] || row['DEPENDENCIA DE LA PNP'] || row['dependencia'];
    const codigo = row['Código'] || row['CODIGO'] || row['codigo'] || row['Codigo'];

    if (dependencia && dependencia.trim()) {
        const nombreLimpio = dependencia.trim();
        const codigoLimpio = codigo ? codigo.toString().trim() : null;

        // Si ya existe esta dependencia, mantener el código si es que no lo tenía
        if (!dependenciasUnicas.has(nombreLimpio) || !dependenciasUnicas.get(nombreLimpio)) {
            dependenciasUnicas.set(nombreLimpio, codigoLimpio);
        }
    }
}

console.log(`📊 Total de dependencias únicas encontradas: ${dependenciasUnicas.size}\n`);
console.log('📝 Actualizando base de datos...\n');

const updateDependencias = db.transaction(() => {
    for (const [nombre, codigo] of dependenciasUnicas) {
        if (!codigo) {
            skipped++;
            console.log(`   ⚠️  ${nombre}: Sin código, omitida`);
            continue;
        }

        try {
            // Verificar si ya existe
            const existing = checkStmt.get(nombre);

            if (existing) {
                // Actualizar el código si es diferente
                if (existing.codigo !== codigo) {
                    const result = updateStmt.run(codigo, nombre);
                    if (result.changes > 0) {
                        updated++;
                        console.log(`   ✓ Actualizado: ${nombre.padEnd(50)} → ${codigo}`);
                    }
                } else {
                    skipped++;
                }
            } else {
                // Insertar nuevo
                insertStmt.run(nombre, codigo);
                inserted++;
                console.log(`   + Insertado: ${nombre.padEnd(50)} → ${codigo}`);
            }
        } catch (error) {
            errors.push({ nombre, error: error.message });
            console.log(`   ✗ Error: ${nombre} - ${error.message}`);
        }
    }
});

try {
    updateDependencias();

    console.log('\n' + '='.repeat(70));
    console.log('📊 RESUMEN DE ACTUALIZACIÓN');
    console.log('='.repeat(70));
    console.log(`✅ Dependencias actualizadas: ${updated}`);
    console.log(`➕ Dependencias insertadas: ${inserted}`);
    console.log(`⚠️  Dependencias omitidas: ${skipped}`);
    console.log(`❌ Errores: ${errors.length}`);

    if (errors.length > 0) {
        console.log('\n⚠️  ERRORES ENCONTRADOS:');
        errors.forEach(err => {
            console.log(`   - ${err.nombre}: ${err.error}`);
        });
    }

    // Verificar dependencias sin código
    const sinCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_dependencia_policial WHERE codigo IS NULL').get();
    console.log(`\n📋 Dependencias sin código: ${sinCodigo.count}`);

    if (sinCodigo.count > 0 && sinCodigo.count <= 20) {
        console.log('\n🔍 Dependencias sin código:');
        const dependenciasSinCodigo = db.prepare('SELECT nombre FROM catalog_dependencia_policial WHERE codigo IS NULL ORDER BY nombre').all();
        dependenciasSinCodigo.forEach(d => console.log(`     - ${d.nombre}`));
    } else if (sinCodigo.count > 20) {
        console.log('\n🔍 Dependencias sin código (primeras 20):');
        const dependenciasSinCodigo = db.prepare('SELECT nombre FROM catalog_dependencia_policial WHERE codigo IS NULL ORDER BY nombre LIMIT 20').all();
        dependenciasSinCodigo.forEach(d => console.log(`     - ${d.nombre}`));
        console.log(`     ... y ${sinCodigo.count - 20} más`);
    }

    // Mostrar estadísticas finales
    const totalDB = db.prepare('SELECT COUNT(*) as count FROM catalog_dependencia_policial').get();
    const conCodigoDB = db.prepare('SELECT COUNT(*) as count FROM catalog_dependencia_policial WHERE codigo IS NOT NULL').get();

    console.log('\n📊 ESTADÍSTICAS FINALES:');
    console.log(`   Total de dependencias en DB: ${totalDB.count}`);
    console.log(`   Dependencias con código: ${conCodigoDB.count}`);
    console.log(`   Porcentaje completado: ${((conCodigoDB.count / totalDB.count) * 100).toFixed(1)}%`);

    console.log('\n✅ Proceso completado exitosamente');
    console.log('='.repeat(70));

} catch (error) {
    console.error('\n❌ Error durante el proceso:', error);
} finally {
    db.close();
}
