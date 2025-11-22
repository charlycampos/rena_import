const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'sqlite.db');

console.log('📊 Poblando tabla catalog_oficina_renadespple...\n');

const oficinas = [
    { nombre: 'OFICINA LIMA', codigo: 1 },
    { nombre: 'OFICINA SAN MARTIN - MOYOBAMBA', codigo: 2 },
    { nombre: 'OFICINA AYACUCHO', codigo: 3 },
    { nombre: 'OFICINA HUANUCO', codigo: 4 },
    { nombre: 'OFICINA CAJAMARCA', codigo: 5 },
    { nombre: 'OFICINA AREQUIPA', codigo: 6 },
    { nombre: 'OFICINA JUNIN - HUANCAYO', codigo: 7 },
    { nombre: 'OFICINA PUNO', codigo: 8 },
    { nombre: 'OFICINA LAMBAYEQUE', codigo: 9 },
    { nombre: 'OFICINA LA LIBERTAD', codigo: 10 },
    { nombre: 'OFICINA ICA', codigo: 11 },
    { nombre: 'OFICINA UCAYALI - PUCALLPA', codigo: 12 },
    { nombre: 'OFICINA CUSCO', codigo: 13 },
    { nombre: 'OFICINA CON NORTE', codigo: 14 },
    { nombre: 'OFICINA  CALLAO', codigo: 15 },
    { nombre: 'OFICINA TACNA', codigo: 16 },
    { nombre: 'OFICINA PIURA', codigo: 17 },
    { nombre: 'OFICINA LORETO', codigo: 18 },
    { nombre: 'OFICINA SANTA', codigo: 19 },
    { nombre: 'OFICINA MADRE DE DIOS', codigo: 20 },
    { nombre: 'OFICINA IQUITOS', codigo: 21 },
    { nombre: 'OFICINA APURIMAC', codigo: 22 },
    { nombre: 'OFICINA SULLANA', codigo: 23 },
    { nombre: 'OFICINA CAÑETE', codigo: 24 },
    { nombre: 'OFICINA MOQUEGUA', codigo: 25 },
    { nombre: 'OFICINA HUARA', codigo: 26 },
    { nombre: 'OFICINA AMAZONAS', codigo: 27 },
    { nombre: 'OFICINA LIMA ESTE', codigo: 58 },
    { nombre: 'OFICINA LIMA SUR', codigo: 59 },
    { nombre: 'OFICINA TUMBES', codigo: 60 },
    { nombre: 'OFICINA PASCO', codigo: 61 },
    { nombre: 'OFICINA HUANCAVELICA', codigo: 62 },
    { nombre: 'OFICINA ANCASH - HUARAZ', codigo: 63 },
    { nombre: 'OFICINA VENTANILLA', codigo: 200 }
];

console.log(`✅ Total de oficinas a insertar: ${oficinas.length}\n`);

// Conectar a BD
const db = new Database(dbPath);

// Limpiar tabla
db.exec('DELETE FROM catalog_oficina_renadespple');
console.log('🗑️  Tabla limpiada\n');

// Insertar oficinas
const insertStmt = db.prepare('INSERT INTO catalog_oficina_renadespple (nombre, codigo, activo) VALUES (?, ?, 1)');

let inserted = 0;
oficinas.forEach(oficina => {
    try {
        insertStmt.run(oficina.nombre, oficina.codigo);
        inserted++;
        console.log(`  ✓ [${oficina.codigo}] ${oficina.nombre}`);
    } catch (e) {
        console.error(`  ✗ Error al insertar "${oficina.nombre}":`, e.message);
    }
});

// Verificar
const count = db.prepare('SELECT COUNT(*) as total FROM catalog_oficina_renadespple WHERE activo = 1').get();

console.log(`\n📊 RESULTADO:`);
console.log(`   Insertadas: ${inserted} oficinas`);
console.log(`   Total en BD: ${count.total}`);

db.close();
console.log('\n✅ Proceso completado!');
