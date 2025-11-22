import { db } from "../src/db";
import { catalogSituacionDetenidoMP } from "../src/db/schema";

const data = [
    { codigo: "0", nombre: "No Especifica" },
    { codigo: "1", nombre: "Libertad" },
    { codigo: "2", nombre: "Citado" },
    { codigo: "3", nombre: "Detenido" },
];

async function main() {
    console.log("🌱 Seeding catalog_situacion_detenido_mp...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogSituacionDetenidoMP);

        await db.insert(catalogSituacionDetenidoMP).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_situacion_detenido_mp:", error);
    }
}

main();
