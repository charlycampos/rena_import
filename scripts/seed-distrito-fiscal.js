const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

const distritosFiscales = [
    { nombre: 'LIMA', codigo: 'COBERTURA_NACIONAL' },
    { nombre: 'LIMA', codigo: 'DF_LIMA' },
    { nombre: 'LIMA SUR', codigo: 'DF_LIMA_SUR' },
    { nombre: 'DJ LIMA_NORTE', codigo: 'DJ_LIMA_NORTE' },
    { nombre: 'LIMA ESTE', codigo: 'DF_LIMA_ESTE' },
    { nombre: 'CALLAO', codigo: 'DF_CALLAO' },
    { nombre: 'HUAURA', codigo: 'DF_HUAURA' },
    { nombre: 'CAÑETE', codigo: 'DF_CANETE' },
    { nombre: 'AMAZONAS', codigo: 'DF_AMAZONAS' },
    { nombre: 'ANCASH', codigo: 'DF_ANCASH' },
    { nombre: 'APURIMAC', codigo: 'DF_APURIMAC' },
    { nombre: 'AREQUIPA', codigo: 'DF_AREQUIPA' },
    { nombre: 'AYACUCHO', codigo: 'DF_AYACUCHO' },
    { nombre: 'CAJAMARCA', codigo: 'DF_CAJAMARCA' },
    { nombre: 'HUANCAVELICA', codigo: 'DF_HUANCAVELICA' },
    { nombre: 'ICA', codigo: 'DF_ICA' },
    { nombre: 'JUNIN', codigo: 'DF_JUNIN' },
    { nombre: 'LA LIBERTAD', codigo: 'DF_LA_LIBERTAD' },
    { nombre: 'LAMBAYEQUE', codigo: 'DF_LAMBAYEQUE' },
    { nombre: 'LORETO', codigo: 'DF_LORETO' },
    { nombre: 'PUNO', codigo: 'DF_PUNO' },
    { nombre: 'SAN MARTIN', codigo: 'DF_SAN_MARTIN' },
    { nombre: 'UCAYALI', codigo: 'DF_UCAYALI' },
    { nombre: 'SANTA', codigo: 'DF_SANTA' },
    { nombre: 'PIURA', codigo: 'DF_PIURA' },
    { nombre: 'SULLANA', codigo: 'DF_SULLANA' },
    { nombre: 'TUMBES', codigo: 'DF_TUMBES' },
    { nombre: 'CUSCO', codigo: 'DF_CUSCO' },
    { nombre: 'HUANUCO', codigo: 'DF_HUANUCO' },
    { nombre: 'MOQUEGUA', codigo: 'DF_MOQUEGUA' },
    { nombre: 'MADRE DE DIOS', codigo: 'DF_DE_MADRE_DE_DIOS' },
    { nombre: 'TACNA', codigo: 'DF_TACNA' },
    { nombre: 'MOQUEGUA', codigo: 'DF_MOQUEGUA' },
    { nombre: 'PASCO', codigo: 'DF_PASCO' },
    { nombre: 'HUANUCO', codigo: 'DF_HUANUCO' },
    { nombre: 'VENTANILLA', codigo: 'DF_VENTANILLA' }
];

console.log('🔄 Verificando datos actuales en catalog_distrito_fiscal...');
const currentCount = db.prepare('SELECT COUNT(*) as count FROM catalog_distrito_fiscal').get();
console.log(`   Registros actuales: ${currentCount.count}\n`);

if (currentCount.count > 0) {
    console.log('⚠️  La tabla ya tiene datos.');
    console.log('   ¿Desea sobrescribir? (Ctrl+C para cancelar o espere 3 segundos para continuar)');

    // Simple timeout para dar chance de cancelar
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    (async () => {
        await wait(3000);
        populate();
    })();
} else {
    populate();
}

function populate() {
    console.log('🚀 Iniciando población de catalog_distrito_fiscal...\n');

    const insert = db.prepare(`
        INSERT INTO catalog_distrito_fiscal (nombre, codigo, activo)
        VALUES (?, ?, 1)
    `);

    const insertMany = db.transaction((items) => {
        for (const item of items) {
            try {
                insert.run(item.nombre, item.codigo);
                console.log(`   ✓ ${item.nombre} (${item.codigo})`);
            } catch (error) {
                console.error(`   ✗ Error insertando ${item.nombre}: ${error.message}`);
            }
        }
    });

    try {
        insertMany(distritosFiscales);

        const finalCount = db.prepare('SELECT COUNT(*) as count FROM catalog_distrito_fiscal').get();
        console.log(`\n✅ Proceso completado. Total de registros: ${finalCount.count}`);

        console.log('\n📊 Resumen de distritos fiscales:');
        const summary = db.prepare('SELECT nombre, codigo FROM catalog_distrito_fiscal ORDER BY nombre').all();
        summary.forEach(row => {
            console.log(`   ${row.nombre.padEnd(25)} → ${row.codigo}`);
        });

    } catch (error) {
        console.error('\n❌ Error durante el proceso:', error);
    } finally {
        db.close();
    }
}
