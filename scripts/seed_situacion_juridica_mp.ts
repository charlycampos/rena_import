import { db } from "../src/db";
import { catalogSituacionJuridicaMP } from "../src/db/schema";

const data = [
    { codigo: "1", nombre: "Detenido" },
    { codigo: "2", nombre: "En Libertad" },
    { codigo: "3", nombre: "Sin Datos" },
];

async function main() {
    console.log("🌱 Seeding catalog_situacion_juridica_mp...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogSituacionJuridicaMP);

        await db.insert(catalogSituacionJuridicaMP).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_situacion_juridica_mp:", error);
    }
}

main();
