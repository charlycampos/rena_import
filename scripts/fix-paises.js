const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = 'sqlite.db';
const db = new Database(dbPath);

console.log('🚀 Corrigiendo catálogo de PAISES...\n');

// Leer catálogos
const catalogsPath = path.join(__dirname, '..', 'catalogs_extracted.json');
const catalogs = JSON.parse(fs.readFileSync(catalogsPath, 'utf-8'));

// El nombre correcto
const paisesData = catalogs['Paises del Mundo'];

if (paisesData && Array.isArray(paisesData)) {
    const stmt = db.prepare(`INSERT OR IGNORE INTO catalog_pais (nombre, activo) VALUES (?, 1)`);

    const unique = [...new Set(paisesData)];
    let insertedCount = 0;

    for (const item of unique) {
        const nombre = String(item).trim();
        if (nombre) {
            try {
                stmt.run(nombre);
                insertedCount++;
            } catch (e) {
                // Ignorar errores
            }
        }
    }

    console.log(`✅ PAISES (Paises del Mundo) → ${insertedCount} registros`);
} else {
    console.log(`❌ No se encontró el catálogo "Paises del Mundo"`);
}

db.close();
console.log('\n🎉 Población de países completada\n');
