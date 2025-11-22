const Database = require('better-sqlite3');
const fs = require('fs');

console.log('=== POBLANDO UBIGEO DESDE ubigeo.xlsx ===\n');

const db = new Database('sqlite.db');
const ubigeoData = JSON.parse(fs.readFileSync('ubigeo-data.json', 'utf8'));

console.log(`Total registros en ubigeo.xlsx: ${ubigeoData.length}`);

db.exec('BEGIN TRANSACTION');

// Limpiar tablas existentes
console.log('\n1️⃣  Limpiando tablas...');
db.exec('DELETE FROM catalog_distrito');
db.exec('DELETE FROM catalog_provincia');
db.exec('DELETE FROM catalog_departamento');

// Extraer departamentos únicos
const deptos = new Map();
ubigeoData.forEach(row => {
    if (row.Dpto_id && row.Dpto_nombre && row.Dpto_nombre !== 'NO REGISTRA') {
        deptos.set(row.Dpto_id, row.Dpto_nombre);
    }
});

console.log(`\n2️⃣  Insertando ${deptos.size} departamentos...`);
const insertDept = db.prepare('INSERT INTO catalog_departamento (id, nombre, codigo, activo) VALUES (?, ?, ?, 1)');
let deptId = 1;
deptos.forEach((nombre, codigo) => {
    insertDept.run(deptId++, nombre.trim(), codigo);
});

// Extraer provincias únicas
const provs = new Map();
ubigeoData.forEach(row => {
    if (row.Prov_id && row.Prov_nombre && row.Prov_nombre !== 'NO REGISTRA') {
        const key = `${row.Dpto_id}_${row.Prov_id}_${row.Prov_nombre}`;
        if (!provs.has(key)) {
            provs.set(key, {
                codigo: row.Prov_id,
                nombre: row.Prov_nombre,
                deptoCodigo: row.Dpto_id
            });
        }
    }
});

console.log(`\n3️⃣  Insertando ${provs.size} provincias...`);
const insertProv = db.prepare('INSERT INTO catalog_provincia (id, nombre, departamento_id, codigo, activo) VALUES (?, ?, ?, ?, 1)');
const provIdMap = new Map(); // Mapeo de codigo a ID autoincremental
let provId = 1;
provs.forEach((prov, key) => {
    // Buscar el ID del departamento por código
    const dept = db.prepare('SELECT id FROM catalog_departamento WHERE codigo = ?').get(prov.deptoCodigo);
    if (dept) {
        insertProv.run(provId, prov.nombre.trim(), dept.id, prov.codigo);
        provIdMap.set(key, provId);
        provId++;
    }
});

// Insertar distritos
const dists = ubigeoData.filter(row =>
    row.Distrito_nombre && row.Distrito_nombre !== 'NO REGISTRA' &&
    row.Prov_nombre && row.Prov_nombre !== 'NO REGISTRA'
);

console.log(`\n4️⃣  Insertando ${dists.length} distritos...`);
const insertDist = db.prepare('INSERT INTO catalog_distrito (id, nombre, provincia_id, codigo, activo) VALUES (?, ?, ?, ?, 1)');
let distId = 1;
dists.forEach(row => {
    const provKey = `${row.Dpto_id}_${row.Prov_id}_${row.Prov_nombre}`;
    const provId = provIdMap.get(provKey);
    if (provId) {
        insertDist.run(distId++, row.Distrito_nombre.trim(), provId, row.Distr_id);
    }
});

db.exec('COMMIT');

// Verificar TUMBES
console.log('\n5️⃣  Verificando TUMBES:');
const tumbBase = db.prepare("SELECT * FROM catalog_departamento WHERE nombre = 'TUMBES'").get();
console.log('Departamento:', tumbBase);

const tumbProvs = db.prepare("SELECT * FROM catalog_provincia WHERE departamento_id = ?").all(tumbBase.id);
console.log(`Provincias: ${tumbProvs.length}`);
tumbProvs.forEach(p => console.log(`  - ${p.nombre}`));

db.close();
console.log('\n✅ UBIGEO poblado exitosamente!');
