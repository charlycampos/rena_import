const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('📊 VERIFICACIÓN DE UNIDADES POLICIALES\n');
console.log('='.repeat(70));

// Estadísticas generales
const total = db.prepare('SELECT COUNT(*) as count FROM catalog_unidad_policial').get();
const conCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_unidad_policial WHERE codigo IS NOT NULL').get();
const sinCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_unidad_policial WHERE codigo IS NULL').get();

console.log(`\n✅ Total de unidades policiales: ${total.count}`);
console.log(`✅ Unidades con código: ${conCodigo.count}`);
console.log(`❌ Unidades sin código: ${sinCodigo.count}`);
console.log(`📊 Porcentaje completado: ${((conCodigo.count / total.count) * 100).toFixed(1)}%`);

// Mostrar ejemplos de unidades con código
console.log('\n📋 Ejemplos de unidades policiales con código (primeras 15):');
console.log('-'.repeat(70));
const ejemplos = db.prepare(`
    SELECT nombre, codigo 
    FROM catalog_unidad_policial 
    WHERE codigo IS NOT NULL 
    ORDER BY nombre 
    LIMIT 15
`).all();

ejemplos.forEach(u => {
    console.log(`   ${u.nombre.padEnd(50)} → ${u.codigo}`);
});

// Unidades importantes
console.log('\n🚔 Unidades importantes:');
console.log('-'.repeat(70));
const importantes = [
    'DIRINCRI',
    'DIVINCRI',
    'DIRCOTE',
    'DIRANDRO',
    'DIRNOP'
];

const stmt = db.prepare('SELECT nombre, codigo FROM catalog_unidad_policial WHERE nombre LIKE ?');
importantes.forEach(nombre => {
    const unidades = db.prepare('SELECT nombre, codigo FROM catalog_unidad_policial WHERE nombre LIKE ? LIMIT 3').all(`%${nombre}%`);
    if (unidades.length > 0) {
        unidades.forEach(u => {
            console.log(`   ${u.nombre.padEnd(50)} → ${u.codigo || 'SIN CÓDIGO'}`);
        });
    }
});

// Si hay unidades sin código, mostrarlas
if (sinCodigo.count > 0) {
    console.log('\n⚠️  UNIDADES SIN CÓDIGO (primeras 20):');
    console.log('-'.repeat(70));
    const unidadesSinCodigo = db.prepare('SELECT nombre FROM catalog_unidad_policial WHERE codigo IS NULL ORDER BY nombre LIMIT 20').all();
    unidadesSinCodigo.forEach(u => {
        console.log(`   - ${u.nombre}`);
    });
    if (sinCodigo.count > 20) {
        console.log(`   ... y ${sinCodigo.count - 20} más`);
    }
}

console.log('\n' + '='.repeat(70));

db.close();
