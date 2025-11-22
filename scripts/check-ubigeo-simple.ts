import { db } from '../src/db';
import { catalogDepartamento, catalogProvincia, catalogDistrito } from '../src/db/schema';
import { count } from 'drizzle-orm';

async function checkUbigeo() {
    const d = await db.select({ c: count() }).from(catalogDepartamento);
    const p = await db.select({ c: count() }).from(catalogProvincia);
    const di = await db.select({ c: count() }).from(catalogDistrito);

    console.log(`DEPARTAMENTOS: ${d[0].c}`);
    console.log(`PROVINCIAS: ${p[0].c}`);
    console.log(`DISTRITOS: ${di[0].c}`);
}

checkUbigeo().catch(console.error);
