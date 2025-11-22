const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

console.log('📊 VERIFICACIÓN DE DEPENDENCIAS POLICIALES\n');
console.log('='.repeat(70));

// Estadísticas generales
const total = db.prepare('SELECT COUNT(*) as count FROM catalog_dependencia_policial').get();
const conCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_dependencia_policial WHERE codigo IS NOT NULL').get();
const sinCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_dependencia_policial WHERE codigo IS NULL').get();

console.log(`\n✅ Total de dependencias policiales: ${total.count}`);
console.log(`✅ Dependencias con código: ${conCodigo.count}`);
console.log(`❌ Dependencias sin código: ${sinCodigo.count}`);
console.log(`📊 Porcentaje completado: ${((conCodigo.count / total.count) * 100).toFixed(1)}%`);

// Mostrar ejemplos de dependencias con código
console.log('\n📋 Ejemplos de dependencias con código (primeras 20):');
console.log('-'.repeat(70));
const ejemplos = db.prepare(`
    SELECT nombre, codigo 
    FROM catalog_dependencia_policial 
    WHERE codigo IS NOT NULL 
    ORDER BY nombre 
    LIMIT 20
`).all();

ejemplos.forEach(d => {
    console.log(`   ${d.nombre.padEnd(55)} → ${d.codigo}`);
});

// Si hay dependencias sin código, mostrarlas
if (sinCodigo.count > 0) {
    console.log('\n⚠️  DEPENDENCIAS SIN CÓDIGO:');
    console.log('-'.repeat(70));
    const dependenciasSinCodigo = db.prepare('SELECT nombre FROM catalog_dependencia_policial WHERE codigo IS NULL ORDER BY nombre').all();
    dependenciasSinCodigo.forEach(d => {
        console.log(`   - ${d.nombre}`);
    });
}

console.log('\n' + '='.repeat(70));

db.close();
