const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('📊 VERIFICACIÓN DE PAÍSES EN CATALOG_PAIS\n');
console.log('='.repeat(70));

// Total de países
const total = db.prepare('SELECT COUNT(*) as count FROM catalog_pais').get();
console.log(`\n✅ Total de países: ${total.count}`);

// Países con código
const conCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_pais WHERE codigo IS NOT NULL').get();
console.log(`✅ Países con código: ${conCodigo.count}`);

// Países sin código
const sinCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_pais WHERE codigo IS NULL').get();
console.log(`❌ Países sin código: ${sinCodigo.count}`);

// Mostrar algunos ejemplos de países con código
console.log('\n📋 Ejemplos de países con código actualizado:');
console.log('-'.repeat(70));
const ejemplos = db.prepare(`
    SELECT nombre, codigo 
    FROM catalog_pais 
    WHERE codigo IS NOT NULL 
    ORDER BY codigo 
    LIMIT 15
`).all();

ejemplos.forEach(p => {
    console.log(`   ${p.nombre.padEnd(35)} → ${p.codigo}`);
});

// Mostrar países específicos importantes
console.log('\n🌎 Países importantes:');
console.log('-'.repeat(70));
const importantes = ['PERU', 'VENEZUELA', 'COLOMBIA', 'BRASIL', 'ARGENTINA', 'CHILE', 'ECUADOR', 'BOLIVIA'];
const stmt = db.prepare('SELECT nombre, codigo FROM catalog_pais WHERE nombre = ?');

importantes.forEach(nombre => {
    const pais = stmt.get(nombre);
    if (pais) {
        console.log(`   ${pais.nombre.padEnd(35)} → ${pais.codigo || 'SIN CÓDIGO'}`);
    }
});

// Si hay países sin código, mostrarlos
if (sinCodigo.count > 0) {
    console.log('\n⚠️  PAÍSES SIN CÓDIGO:');
    console.log('-'.repeat(70));
    const paisesSinCodigo = db.prepare('SELECT nombre FROM catalog_pais WHERE codigo IS NULL ORDER BY nombre').all();
    paisesSinCodigo.forEach(p => {
        console.log(`   - ${p.nombre}`);
    });
}

console.log('\n' + '='.repeat(70));

db.close();
