import { db } from '../src/db';
import { catalogUnidadPolicial } from '../src/db/schema';
import * as XLSX from 'xlsx';

const filePath = 'd:\\Usuarios\\ccampos\\Documents\\Python Scripts\\rena_import\\unidad policial.xlsx';

async function importUnidades() {
    console.log("🚀 Iniciando importación de Unidades Policiales (Modo Seguro)...");

    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];

    console.log(`📊 Total de filas encontradas: ${data.length}`);

    console.log("🧹 Limpiando tabla de Unidades Policiales...");
    await db.delete(catalogUnidadPolicial);

    let count = 0;
    const insertedCodes = new Set<string>();
    const insertedNames = new Set<string>();

    for (let i = 1; i < data.length; i++) {
        const row = data[i];
        if (!row || row.length < 2) continue;

        let nombre = String(row[1] || '').trim().toUpperCase();
        let codigo = row[2] ? String(row[2]).trim() : `GEN-${i}`;

        if (!nombre) continue;

        // Manejo de duplicados de NOMBRE
        if (insertedNames.has(nombre)) {
            // Si el nombre ya existe, lo saltamos (asumimos que es la misma unidad)
            // O podríamos agregarle algo para diferenciarlo, pero para catálogos suele ser mejor únicos.
            continue;
        }

        // Manejo de duplicados de CÓDIGO
        if (insertedCodes.has(codigo)) {
            codigo = `${codigo}-${i}`; // Hacer único el código
        }

        try {
            await db.insert(catalogUnidadPolicial).values({
                nombre: nombre,
                codigo: codigo,
                activo: true
            });
            insertedCodes.add(codigo);
            insertedNames.add(nombre);
            count++;
        } catch (error) {
            console.error(`Error en fila ${i}:`, error);
        }
    }

    console.log(`✅ Importación completada. ${count} unidades únicas insertadas.`);
}

importUnidades().catch(console.error);
