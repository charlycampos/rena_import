const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'sqlite.db');
const mapPath = path.join(__dirname, 'delito_modalidad_map.json');

console.log('📊 Poblando tabla catalog_modalidad...\n');

// Leer el mapa de delitos-modalidades
const delitoModalidadMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));

// Extraer todas las modalidades únicas
const modalidadesSet = new Set();

Object.values(delitoModalidadMap).forEach(modalidades => {
    modalidades.forEach(mod => modalidadesSet.add(mod));
});

const modalidades = Array.from(modalidadesSet).sort();

console.log(`✅ Encontradas ${modalidades.length} modalidades únicas\n`);

// Conectar a BD
const db = new Database(dbPath);

// Limpiar tabla
db.exec('DELETE FROM catalog_modalidad');
console.log('🗑️  Tabla limpiada\n');

// Insertar modalidades
const insertStmt = db.prepare('INSERT INTO catalog_modalidad (nombre, activo) VALUES (?, 1)');

let inserted = 0;
modalidades.forEach(modalidad => {
    try {
        insertStmt.run(modalidad);
        inserted++;
        console.log(`  ✓ ${modalidad}`);
    } catch (e) {
        console.error(`  ✗ Error al insertar "${modalidad}":`, e.message);
    }
});

// Verificar
const count = db.prepare('SELECT COUNT(*) as total FROM catalog_modalidad WHERE activo = 1').get();

console.log(`\n📊 RESULTADO:`);
console.log(`   Insertadas: ${inserted} modalidades`);
console.log(`   Total en BD: ${count.total}`);

db.close();
console.log('\n✅ Proceso completado!');
