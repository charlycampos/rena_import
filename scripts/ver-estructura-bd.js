const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('=== ESTRUCTURA REAL DE LA BASE DE DATOS ===\n');

// Ver estructura de las tablas
console.log('📋 TABLA catalog_departamento:');
const deptCols = db.prepare("PRAGMA table_info(catalog_departamento)").all();
console.log('Columnas:', deptCols.map(c => c.name).join(', '));
const deptos = db.prepare('SELECT * FROM catalog_departamento LIMIT 5').all();
console.log('Primeros 5 registros:');
console.table(deptos);

console.log('\n📋 TABLA catalog_provincia:');
const provCols = db.prepare("PRAGMA table_info(catalog_provincia)").all();
console.log('Columnas:', provCols.map(c => c.name).join(', '));
const provs = db.prepare('SELECT * FROM catalog_provincia LIMIT 5').all();
console.log('Primeros 5 registros:');
console.table(provs);

console.log('\n📋 TABLA catalog_distrito:');
const distCols = db.prepare("PRAGMA table_info(catalog_distrito)").all();
console.log('Columnas:', distCols.map(c => c.name).join(', '));
const dists = db.prepare('SELECT * FROM catalog_distrito LIMIT 5').all();
console.log('Primeros 5 registros:');
console.table(dists);

// Buscar TUMBES específicamente
console.log('\n🔍 BUSCAR "TUMBES":');
console.log('\nDepartamento:');
const tDept = db.prepare("SELECT * FROM catalog_departamento WHERE nombre LIKE '%TUMBES%'").all();
console.table(tDept);

console.log('\nProvincia:');
const tProv = db.prepare("SELECT * FROM catalog_provincia WHERE nombre LIKE '%TUMBES%'").all();
console.table(tProv);

console.log('\nDistrito:');
const tDist = db.prepare("SELECT * FROM catalog_distrito WHERE nombre LIKE '%TUMBES%'").all();
console.table(tDist);

db.close();
