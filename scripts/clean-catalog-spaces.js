const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('=== Limpiando espacios en catálogos ===\n');

const tables = [
    { name: 'catalog_departamento', total: 0, updated: 0 },
    { name: 'catalog_provincia', total: 0, updated: 0 },
    { name: 'catalog_distrito', total: 0, updated: 0 },
    { name: 'catalog_delitos', total: 0, updated: 0 },
    { name: 'catalog_pais', total: 0, updated: 0 },
    { name: 'catalog_tipo_documento', total: 0, updated: 0 },
    { name: 'catalog_estado_civil', total: 0, updated: 0 },
    { name: 'catalog_sexo', total: 0, updated: 0 },
    { name: 'catalog_unidad_policial', total: 0, updated: 0 },
    { name: 'catalog_sub_unidad_pnp', total: 0, updated: 0 },
    { name: 'catalog_modalidad', total: 0, updated: 0 },
    { name: 'catalog_motivo_detencion', total: 0, updated: 0 },
];

db.exec('BEGIN TRANSACTION');

tables.forEach(table => {
    try {
        // Contar total
        const count = db.prepare(`SELECT COUNT(*) as count FROM ${table.name}`).get();
        table.total = count.count;

        // Obtener registros con espacios
        const rows = db.prepare(`SELECT id, nombre FROM ${table.name}`).all();

        rows.forEach(row => {
            const trimmed = row.nombre.trim();
            if (row.nombre !== trimmed) {
                db.prepare(`UPDATE ${table.name} SET nombre = ? WHERE id = ?`).run(trimmed, row.id);
                table.updated++;
            }
        });

        console.log(`✓ ${table.name}: ${table.total} registros, ${table.updated} actualizados`);
    } catch (error) {
        console.error(`✗ Error en ${table.name}:`, error.message);
    }
});

db.exec('COMMIT');

console.log('\n=== Resumen ===');
const totalUpdated = tables.reduce((sum, t) => sum + t.updated, 0);
console.log(`Total de registros actualizados: ${totalUpdated}`);

db.close();
console.log('\n✅ Limpieza completada');
