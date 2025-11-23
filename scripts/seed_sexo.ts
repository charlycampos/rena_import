import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { catalogSexo } from '../src/db/schema';

const sqlite = new Database('sqlite.db');
const db = drizzle(sqlite);

async function seed() {
    console.log('🌱 Seeding catalog_sexo...');

    // Limpiar tabla
    await db.delete(catalogSexo);

    // Insertar datos - nombre será el código para que se muestre M/F en la grilla
    await db.insert(catalogSexo).values([
        { nombre: 'M', codigo: 'M', activo: true },
        { nombre: 'F', codigo: 'F', activo: true },
    ]);

    console.log('✅ Done!');
    process.exit(0);
}

seed().catch((error) => {
    console.error('Error seeding:', error);
    process.exit(1);
});
