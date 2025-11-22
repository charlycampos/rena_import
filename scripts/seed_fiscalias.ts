import { db } from "../src/db";
import { catalogFiscalias } from "../src/db/schema";
import * as XLSX from "xlsx";

async function main() {
    console.log("🌱 Seeding catalog_fiscalias...");
    try {
        // Leer el archivo Excel
        const wb = XLSX.readFile("fiscalias.xlsx");
        const ws = wb.Sheets[wb.SheetNames[0]];
        const excelData = XLSX.utils.sheet_to_json(ws);

        console.log(`📊 Found ${excelData.length} fiscalías in Excel`);

        // Transformar los datos
        const data = excelData.map((row: any) => ({
            nombre: row.FISCALIAS,
            distritoFiscal: row["DISTRITO FISCAL"],
            codigo: row.CODIGO,
        }));

        // Limpiar tabla antes de insertar
        await db.delete(catalogFiscalias);

        // Insertar en lotes de 100
        const batchSize = 100;
        for (let i = 0; i < data.length; i += batchSize) {
            const batch = data.slice(i, i + batchSize);
            await db.insert(catalogFiscalias).values(batch);
            console.log(`✓ Inserted batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(data.length / batchSize)}`);
        }

        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_fiscalias:", error);
    }
}

main();
