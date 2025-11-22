const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('=== Verificando espacios en UBIGEO ===\n');

// Verificar Departamentos
console.log('DEPARTAMENTOS:');
const deptos = db.prepare('SELECT id, nombre FROM catalog_departamento WHERE activo = 1').all();
deptos.forEach(d => {
    if (d.nombre !== d.nombre.trim()) {
        console.log(`  ⚠️  ID ${d.id}: "${d.nombre}" tiene espacios (longitud: ${d.nombre.length})`);
    }
});
console.log(`Total: ${deptos.length} departamentos\n`);

// Verificar Provincias
console.log('PROVINCIAS:');
const provs = db.prepare('SELECT id, nombre FROM catalog_provincia WHERE activo = 1').all();
const provsConEspacios = provs.filter(p => p.nombre !== p.nombre.trim());
if (provsConEspacios.length > 0) {
    console.log(`  ⚠️  ${provsConEspacios.length} provincias con espacios:`);
    provsConEspacios.slice(0, 10).forEach(p => {
        console.log(`     ID ${p.id}: "${p.nombre}"`);
    });
} else {
    console.log('  ✅ Sin espacios');
}
console.log(`Total: ${provs.length} provincias\n`);

// Verificar Distritos
console.log('DISTRITOS:');
const dists = db.prepare('SELECT id, nombre FROM catalog_distrito WHERE activo = 1').all();
const distsConEspacios = dists.filter(d => d.nombre !== d.nombre.trim());
if (distsConEspacios.length > 0) {
    console.log(`  ⚠️  ${distsConEspacios.length} distritos con espacios:`);
    distsConEspacios.slice(0, 10).forEach(d => {
        console.log(`     ID ${d.id}: "${d.nombre}"`);
    });
} else {
    console.log('  ✅ Sin espacios');
}
console.log(`Total: ${dists.length} distritos\n`);

// Buscar específicamente TUMBES
console.log('=== Buscando TUMBES ===');
const tumbesDept = db.prepare("SELECT * FROM catalog_departamento WHERE nombre LIKE '%TUMBES%' AND activo = 1").all();
console.log('Departamento:', tumbesDept.map(d => `"${d.nombre}" (len: ${d.nombre.length})`));

const tumbesProv = db.prepare("SELECT * FROM catalog_provincia WHERE nombre LIKE '%TUMBES%' AND activo = 1").all();
console.log('Provincia:', tumbesProv.map(p => `"${p.nombre}" (len: ${p.nombre.length})`));

const tumbesDist = db.prepare("SELECT * FROM catalog_distrito WHERE nombre LIKE '%TUMBES%' AND activo = 1").all();
console.log('Distrito:', tumbesDist.map(d => `"${d.nombre}" (len: ${d.nombre.length})`));

db.close();
