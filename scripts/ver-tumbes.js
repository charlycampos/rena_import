const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('=== DATOS TUMBES EN LA BASE DE DATOS ===\n');

console.log('DEPARTAMENTO:');
const tDept = db.prepare("SELECT * FROM catalog_departamento WHERE nombre LIKE '%TUMBES%'").all();
tDept.forEach(d => {
    console.log(JSON.stringify(d, null, 2));
});

console.log('\nPROVINCIA:');
const tProv = db.prepare("SELECT * FROM catalog_provincia WHERE nombre LIKE '%TUMBES%'").all();
tProv.forEach(p => {
    console.log(JSON.stringify(p, null, 2));
});

console.log('\nDISTRITO:');
const tDist = db.prepare("SELECT * FROM catalog_distrito WHERE nombre LIKE '%TUMBES%'").all();
tDist.forEach(d => {
    console.log(JSON.stringify(d, null, 2));
});

console.log('\n=== RESUMEN ===');
console.log(`Departamentos con TUMBES: ${tDept.length}`);
console.log(`Provincias con TUMBES: ${tProv.length}`);
console.log(`Distritos con TUMBES: ${tDist.length}`);

db.close();
