import { db, seedCatalogs } from './src/db/index';

async function main() {
    console.log('🚀 Iniciando población de catálogos...\n');

    try {
        await seedCatalogs();
        console.log('✅ Proceso completado exitosamente');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

main();
