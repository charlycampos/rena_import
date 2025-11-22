import { db } from '../src/db';
import { catalogUnidadPolicial } from '../src/db/schema';
import { count } from 'drizzle-orm';

async function checkUnidades() {
    console.log("🔍 Verificando catálogo de Unidades Policiales...");

    const total = await db.select({ count: count() }).from(catalogUnidadPolicial);
    console.log(`📊 Total de registros: ${total[0].count}`);

    if (total[0].count > 0) {
        const sample = await db.select().from(catalogUnidadPolicial).limit(5);
        console.log("📋 Ejemplos:");
        console.table(sample.map(u => ({ id: u.id, nombre: u.nombre, codigo: u.codigo })));
    } else {
        console.log("⚠️ La tabla está VACÍA.");
    }
}

checkUnidades().catch(console.error);
