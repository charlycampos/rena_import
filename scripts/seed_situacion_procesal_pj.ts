import { db } from "../src/db";
import { catalogSituacionProcesalPJ } from "../src/db/schema";

const data = [
    { codigo: "0", nombre: "No Registra" },
    { codigo: "1", nombre: "Procesado" },
    { codigo: "2", nombre: "Sentenciado" },
];

async function main() {
    console.log("🌱 Seeding catalog_situacion_procesal_pj...");
    try {
        await db.delete(catalogSituacionProcesalPJ);
        await db.insert(catalogSituacionProcesalPJ).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_situacion_procesal_pj:", error);
    }
}

main();
