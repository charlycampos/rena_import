import { db } from '../src/db';
import { catalogDepartamento, catalogProvincia, catalogDistrito } from '../src/db/schema';
import * as XLSX from 'xlsx';
import { eq } from 'drizzle-orm';

const filePath = 'd:\\Usuarios\\ccampos\\Documents\\Python Scripts\\rena_import\\ubigeo.xlsx';

async function importUbigeo() {
    console.log("🚀 Iniciando importación de UBIGEO desde Excel...");

    // 1. Leer Excel
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    console.log(`📊 Total de filas encontradas: ${data.length}`);

    // 2. Limpiar tablas existentes (orden inverso por FKs)
    console.log("🧹 Limpiando tablas de catálogo...");
    await db.delete(catalogDistrito);
    await db.delete(catalogProvincia);
    await db.delete(catalogDepartamento);

    // Estructuras para evitar duplicados
    const deptosMap = new Map<string, number>(); // codigo -> id_db
    const provsMap = new Map<string, number>();  // codigo -> id_db

    let deptosCount = 0;
    let provsCount = 0;
    let distsCount = 0;

    console.log("💾 Insertando datos...");

    // Procesar cada fila
    for (const row of data as any[]) {
        const dptoCodigo = String(row['Dpto_id'] || '').trim();
        const dptoNombre = String(row['Dpto_nombre'] || '').trim().toUpperCase();

        const provCodigo = String(row['Prov_id'] || '').trim();
        const provNombre = String(row['Prov_nombre'] || '').trim().toUpperCase();

        const distCodigo = String(row['Distr_id'] || '').trim();
        const distNombre = String(row['Distrito_nombre'] || '').trim().toUpperCase();

        if (!dptoCodigo || !provCodigo || !distCodigo) continue;

        // --- DEPARTAMENTO ---
        if (!deptosMap.has(dptoCodigo)) {
            const res = await db.insert(catalogDepartamento).values({
                nombre: dptoNombre,
                codigo: dptoCodigo,
                activo: true
            }).returning({ id: catalogDepartamento.id });

            deptosMap.set(dptoCodigo, res[0].id);
            deptosCount++;
        }
        const deptoId = deptosMap.get(dptoCodigo)!;

        // --- PROVINCIA ---
        // Usamos una clave compuesta para el mapa porque el código de provincia podría repetirse en diferentes departamentos (aunque en UBIGEO suele ser único, mejor prevenir)
        // En UBIGEO estándar: Prov ID es único (ej. 1501), pero usaremos el código tal cual.
        if (!provsMap.has(provCodigo)) {
            const res = await db.insert(catalogProvincia).values({
                nombre: provNombre,
                departamentoId: deptoId,
                codigo: provCodigo,
                activo: true
            }).returning({ id: catalogProvincia.id });

            provsMap.set(provCodigo, res[0].id);
            provsCount++;
        }
        const provId = provsMap.get(provCodigo)!;

        // --- DISTRITO ---
        // Los distritos se insertan directamente
        await db.insert(catalogDistrito).values({
            nombre: distNombre,
            provinciaId: provId,
            codigo: distCodigo,
            activo: true
        });
        distsCount++;
    }

    console.log("\n✅ Importación completada con éxito:");
    console.log(`   - Departamentos: ${deptosCount}`);
    console.log(`   - Provincias:    ${provsCount}`);
    console.log(`   - Distritos:     ${distsCount}`);
}

importUbigeo().catch((err) => {
    console.error("❌ Error en la importación:", err);
});
