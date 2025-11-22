import { db } from '../src/db';
import { catalogDepartamento, catalogProvincia, catalogDistrito } from '../src/db/schema';
import { eq } from 'drizzle-orm';

async function testGetCatalogs() {
    console.log("🧪 Probando lógica de getCatalogsForValidation...");

    const departamentos = await db.select().from(catalogDepartamento);
    const provincias = await db.select().from(catalogProvincia);
    const distritos = await db.select().from(catalogDistrito);

    console.log(`Datos crudos: D=${departamentos.length}, P=${provincias.length}, Di=${distritos.length}`);

    const deptMap = new Map(departamentos.map(d => [d.id, d.nombre]));
    // Nota: en el server action original usaba p.departamentoId, verificar si el campo es correcto en schema
    const provMap = new Map(provincias.map(p => [p.id, { nombre: p.nombre, deptoId: p.departamentoId }]));

    const ubigeoFull = distritos.map(d => {
        const prov = provMap.get(d.provinciaId!) || { nombre: 'DESCONOCIDO', deptoId: 0 };
        // @ts-ignore
        const depto = deptMap.get(prov.deptoId!) || 'DESCONOCIDO';
        return {
            distrito: d.nombre,
            provincia: prov.nombre,
            departamento: depto,
            label: `${depto} > ${prov.nombre} > ${d.nombre}`
        };
    });

    console.log(`✅ UbigeoFull generado: ${ubigeoFull.length} elementos.`);
    console.log("Muestra (primeros 3):", ubigeoFull.slice(0, 3));

    const desconocidos = ubigeoFull.filter(u => u.departamento === 'DESCONOCIDO' || u.provincia === 'DESCONOCIDO');
    console.log(`⚠️ Desconocidos (fallos de relación): ${desconocidos.length}`);
}

testGetCatalogs().catch(console.error);
