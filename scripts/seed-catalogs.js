const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = 'sqlite.db';
const db = new Database(dbPath);

console.log('🚀 Iniciando población de catálogos...\n');

// Leer catálogos
const catalogsPath = path.join(__dirname, '..', 'catalogs_extracted.json');
const catalogs = JSON.parse(fs.readFileSync(catalogsPath, 'utf-8'));

// Mapeo de catálogos a tablas
const catalogMappings = {
    'DELITOS': 'catalog_delitos',
    'PAISES': 'catalog_pais',
    'DEPARTAMENTO': 'catalog_departamento',
    'PROVINCIA': 'catalog_provincia',
    'DISTRITO': 'catalog_distrito',
    'Tipos de Documentos': 'catalog_tipo_documento',
    'ESTADO CIVIL': 'catalog_estado_civil',
    'SEXO': 'catalog_sexo',
    'UNIDAD POLICIAL': 'catalog_unidad_policial',
    'SUB UNIDAD PNP': 'catalog_sub_unidad_pnp',
    'MODALIDAD': 'catalog_modalidad',
    'MOTIVO DETENCION': 'catalog_motivo_detencion',
};

// Poblar cada catálogo
for (const [catalogKey, tableName] of Object.entries(catalogMappings)) {
    const catalogData = catalogs[catalogKey];

    if (catalogData && Array.isArray(catalogData)) {
        const unique = [...new Set(catalogData)]; // Eliminar duplicados
        const stmt = db.prepare(`INSERT OR IGNORE INTO ${tableName} (nombre, activo) VALUES (?, 1)`);

        let insertedCount = 0;
        for (const item of unique) {
            const nombre = String(item).trim();
            if (nombre) {
                try {
                    stmt.run(nombre);
                    insertedCount++;
                } catch (e) {
                    // Ignorar errores de duplicados
                }
            }
        }

        console.log(`✅ ${catalogKey.padEnd(30)} → ${insertedCount} registros`);
    } else {
        console.log(`⚠️  ${catalogKey.padEnd(30)} → No encontrado en JSON`);
    }
}

db.close();
console.log('\n🎉 Catálogos poblados exitosamente\n');
