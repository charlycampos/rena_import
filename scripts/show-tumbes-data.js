const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('=== ESTRUCTURA DE DATOS UBIGEO: TUMBES ===\n');

// 1. Buscar departamento TUMBES
console.log('1️⃣  DEPARTAMENTO:');
const dept = db.prepare(`SELECT id, nombre FROM catalog_departamento WHERE nombre LIKE '%TUMBES%' AND activo = 1`).all();
dept.forEach(d => {
    console.log(`   ID: ${d.id}, Nombre: "${d.nombre}" (longitud: ${d.nombre.length})`);
});

if (dept.length === 0) {
    console.log('   ❌ No se encontró departamento TUMBES');
} else {
    const deptId = dept[0].id;

    // 2. Buscar provincias de TUMBES
    console.log('\n2️⃣  PROVINCIAS del departamento TUMBES:');
    const provs = db.prepare(`SELECT id, nombre, departamentoId FROM catalog_provincia WHERE departamentoId = ? AND activo = 1`).all(deptId);
    console.log(`   Total: ${provs.length} provincias`);
    provs.forEach(p => {
        console.log(`   - ID: ${p.id}, Nombre: "${p.nombre}" (deptoId: ${p.departamentoId})`);
    });

    // 3. Buscar distritos de cada provincia de TUMBES
    console.log('\n3️⃣  DISTRITOS:');
    provs.forEach(prov => {
        const dists = db.prepare(`SELECT id, nombre, provinciaId FROM catalog_distrito WHERE provinciaId = ? AND activo = 1`).all(prov.id);
        console.log(`\n   Provincia "${prov.nombre}" (${dists.length} distritos):`);
        dists.forEach(d => {
            console.log(`      - "${d.nombre}"`);
        });
    });
}

// 4. Verificar TUMBES-TUMBES-TUMBES
console.log('\n4️⃣  ¿EXISTE LA COMBINACIÓN "TUMBES > TUMBES > TUMBES"?');
try {
    const departamentos = db.prepare('SELECT id, nombre FROM catalog_departamento WHERE activo = 1').all();
    const provincias = db.prepare('SELECT id, nombre, departamentoId FROM catalog_provincia WHERE activo = 1').all();
    const distritos = db.prepare('SELECT id, nombre, provinciaId FROM catalog_distrito WHERE activo = 1').all();

    const deptMap = new Map(departamentos.map(d => [d.id, d.nombre.trim()]));
    const provMap = new Map(provincias.map(p => [p.id, { nombre: p.nombre.trim(), deptoId: p.departamentoId }]));

    const tumbesUbigeos = distritos
        .map(d => {
            const prov = provMap.get(d.provinciaId);
            if (!prov) return null;
            const depto = deptMap.get(prov.deptoId);
            if (!depto) return null;
            return {
                distrito: d.nombre.trim(),
                provincia: prov.nombre,
                departamento: depto
            };
        })
        .filter(u => u && u.departamento === 'TUMBES');

    const exactMatch = tumbesUbigeos.find(u =>
        u.departamento === 'TUMBES' &&
        u.provincia === 'TUMBES' &&
        u.distrito === 'TUMBES'
    );

    if (exactMatch) {
        console.log('   ✅ SÍ EXISTE: TUMBES > TUMBES > TUMBES');
    } else {
        console.log('   ❌ NO EXISTE esta combinación exacta');
        console.log('\n   💡 Combinaciones disponibles:');
        tumbesUbigeos.slice(0, 15).forEach(u => {
            console.log(`      ${u.departamento} > ${u.provincia} > ${u.distrito}`);
        });
        if (tumbesUbigeos.length > 15) {
            console.log(`      ... y ${tumbesUbigeos.length - 15} más`);
        }
    }
} catch (error) {
    console.error('Error:', error.message);
}

db.close();
