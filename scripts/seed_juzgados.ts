import { db } from "../src/db";
import { catalogJuzgados } from "../src/db/schema";
import * as XLSX from "xlsx";

async function main() {
    console.log("🌱 Seeding catalog_juzgados...");
    try {
        // Leer el archivo Excel
        const wb = XLSX.readFile("juzgados.xlsx");
        const ws = wb.Sheets[wb.SheetNames[0]];
        const excelData = XLSX.utils.sheet_to_json(ws);

        console.log(`📊 Found ${excelData.length} juzgados in Excel`);

        // Transformar los datos y filtrar los que no tienen nombre
        const data = excelData
            .filter((row: any) => row["Dependencias del PJ"]) // Filtrar nulos
            .map((row: any) => ({
                nombre: row["Dependencias del PJ"],
                distritoFiscal: row["Distrito Fiscal"],
                abreviado: row.Abreviado,
                codigo: row.Código,
            }));

        console.log(`✓ Filtered to ${data.length} valid juzgados`);

        // Limpiar tabla antes de insertar
        await db.delete(catalogJuzgados);

        // Insertar en lotes de 100
        const batchSize = 100;
        for (let i = 0; i < data.length; i += batchSize) {
            const batch = data.slice(i, i + batchSize);
            await db.insert(catalogJuzgados).values(batch);
            console.log(`✓ Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(data.length / batchSize)}`);
        }

        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_juzgados:", error);
    }
}

main();
