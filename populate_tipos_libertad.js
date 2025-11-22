const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'sqlite.db');

console.log('📊 Poblando tabla catalog_tipos_libertad...\n');

const tiposLibertad = [
    { nombre: 'NO ESPECIFICA', codigo: 0 },
    { nombre: 'LIBERDAD CONDICIONAL', codigo: 1 },
    { nombre: 'LIBERTAD ART. 200', codigo: 2 },
    { nombre: 'INDULTO', codigo: 3 },
    { nombre: 'HOMONIMIA', codigo: 4 },
    { nombre: 'PENA CUMPLIDA', codigo: 5 },
    { nombre: 'TERMINACION ANTICIP. PROCESO', codigo: 6 },
    { nombre: 'CONMUTACION PENA (26940)', codigo: 7 },
    { nombre: 'ABSOLUCION', codigo: 8 },
    { nombre: 'LIBERTAD ART. 137', codigo: 9 },
    { nombre: 'DERECHO DE GRACIA', codigo: 10 },
    { nombre: 'COMPARECENCIA', codigo: 11 },
    { nombre: 'EXTENTO DE PENA', codigo: 12 },
    { nombre: 'AMNISTIA', codigo: 13 },
    { nombre: 'LIBERTAD INCONDICIONAL ART. 201', codigo: 14 },
    { nombre: 'EXCLUSION PEN D.LEY 815', codigo: 15 },
    { nombre: 'EXCLUSION PEN D.LEY 25582', codigo: 16 },
    { nombre: 'SOBRESEIMIENTO', codigo: 17 },
    { nombre: 'SUB-CONDICIONAL', codigo: 18 },
    { nombre: 'COMPARECENCIA RESTRINGIDA', codigo: 19 },
    { nombre: 'LIBERTAD INMEDIATA', codigo: 20 },
    { nombre: 'PENA SUSPENDIDA', codigo: 21 },
    { nombre: 'COMPARECENCIA SIMPLE', codigo: 22 },
    { nombre: 'PRESTACION DE SERVICIOS A LA COMUNIDAD', codigo: 23 },
    { nombre: 'SEMI LIBERTAD', codigo: 24 },
    { nombre: 'NO HAY MERITO PARA PASAR A JUICIO ORAL', codigo: 25 },
    { nombre: 'POR FALLECIMIENTO', codigo: 26 },
    { nombre: 'LIBERTAD CONDICIONAL', codigo: 27 },
    { nombre: 'ARRESTO DOMICILIARIO', codigo: 28 },
    { nombre: 'COSA JUZGADA', codigo: 29 },
    { nombre: 'PRESCRIPCION DE LA ACCION PENAL', codigo: 30 },
    { nombre: 'RESERVA DEL FALLO CONDENATORIO', codigo: 31 },
    { nombre: 'EXCESO DE DETENCION', codigo: 32 },
    { nombre: 'CONVERSION DE PENA', codigo: 33 },
    { nombre: 'OTRO TIPO DE LIBERTAD', codigo: 34 },
    { nombre: 'SUSPENDIDA EN EJECUCION', codigo: 35 },
    { nombre: 'VARIACION DEL MANDATO DE DETENCION', codigo: 36 },
    { nombre: 'VENCIMIENTO DEL PLAZO DE DETENCION', codigo: 37 },
    { nombre: 'NULIDAD DE SENTENCIA', codigo: 38 }
];

console.log(`✅ Total de tipos de libertad a insertar: ${tiposLibertad.length}\n`);

// Conectar a BD
const db = new Database(dbPath);

// Limpiar tabla
db.exec('DELETE FROM catalog_tipos_libertad');
console.log('🗑️  Tabla limpiada\n');

// Insertar tipos de libertad
const insertStmt = db.prepare('INSERT INTO catalog_tipos_libertad (nombre, codigo, activo) VALUES (?, ?, 1)');

let inserted = 0;
tiposLibertad.forEach(tipo => {
    try {
        insertStmt.run(tipo.nombre, tipo.codigo);
        inserted++;
        console.log(`  ✓ [${tipo.codigo}] ${tipo.nombre}`);
    } catch (e) {
        console.error(`  ✗ Error al insertar "${tipo.nombre}":`, e.message);
    }
});

// Verificar
const count = db.prepare('SELECT COUNT(*) as total FROM catalog_tipos_libertad WHERE activo = 1').get();

console.log(`\n📊 RESULTADO:`);
console.log(`   Insertadas: ${inserted} tipos de libertad`);
console.log(`   Total en BD: ${count.total}`);

db.close();
console.log('\n✅ Proceso completado!');
