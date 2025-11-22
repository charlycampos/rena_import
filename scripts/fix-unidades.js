const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = 'sqlite.db';
const db = new Database(dbPath);

console.log('🚀 Poblando catálogo de Unidades Policiales...\n');

const catalogsPath = path.join(__dirname, '..', 'catalogs_extracted.json');
const catalogs = JSON.parse(fs.readFileSync(catalogsPath, 'utf-8'));

// Buscar la columna correcta
const unidadesKey = Object.keys(catalogs).find(k => k.toLowerCase().includes('unidad') && k.toLowerCase().includes('policial'));

if (unidadesKey) {
    const unidadesData = catalogs[unidadesKey];
    console.log(`✓ Encontrado: "${unidadesKey}" con ${unidadesData.length} registros\n`);

    const stmt = db.prepare(`INSERT OR IGNORE INTO catalog_unidad_policial (nombre, activo) VALUES (?, 1)`);

    const unique = [...new Set(unidadesData)];
    let insertedCount = 0;

    for (const item of unique) {
        const nombre = String(item).trim();
        if (nombre) {
            try {
                stmt.run(nombre);
                insertedCount++;
            } catch (e) {
                console.error(`Error: ${nombre}`, e.message);
            }
        }
    }

    console.log(`✅ UNIDADES POLICIALES → ${insertedCount} registros insertados\n`);
} else {
    console.log('❌ No se encontró columna de Unidades Policiales\n');
    console.log('Columnas disponibles:');
    Object.keys(catalogs).forEach(k => console.log(`  - ${k}`));
}

db.close();
