import { db } from '../src/db';
import { catalogDepartamento, catalogProvincia, catalogDistrito } from '../src/db/schema';
import { count } from 'drizzle-orm';

async function checkUbigeo() {
    console.log("🔍 Verificando catálogos de UBIGEO...");

    const totalDeptos = await db.select({ count: count() }).from(catalogDepartamento);
    const totalProvs = await db.select({ count: count() }).from(catalogProvincia);
    const totalDists = await db.select({ count: count() }).from(catalogDistrito);

    console.log(`📊 Departamentos: ${totalDeptos[0].count}`);
    console.log(`📊 Provincias:    ${totalProvs[0].count}`);
    console.log(`📊 Distritos:     ${totalDists[0].count}`);

    if (totalDists[0].count > 0) {
        console.log("\n📋 Ejemplo de Distritos (con jerarquía):");
        // Obtener 5 distritos al azar con sus relaciones
        const sample = await db.query.catalogDistrito.findMany({
            limit: 5,
            with: {
                provincia: {
                    with: {
                        departamento: true
                    }
                }
            }
        });

        sample.forEach(d => {
            const prov = d.provincia;
            const depto = prov?.departamento;
            console.log(` - ${depto?.nombre} > ${prov?.nombre} > ${d.nombre} (ID: ${d.id})`);
        });
    } else {
        console.log("⚠️ Las tablas de Ubigeo parecen estar VACÍAS o incompletas.");
    }
}

checkUbigeo().catch(console.error);
