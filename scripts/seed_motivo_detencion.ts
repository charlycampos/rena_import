import { db } from "../src/db";
import { catalogMotivoDetencion } from "../src/db/schema";

const data = [
    { nombre: "NO ESPECIFICA", codigo: "0" },
    { nombre: "MANDATO JUDICIAL", codigo: "1" },
    { nombre: "RQ", codigo: "1" },
    { nombre: "FLAGRANCIA", codigo: "2" },
    { nombre: "DETENCION PRELIMINAR", codigo: "3" },
    { nombre: "OTROS", codigo: "4" },
];

async function main() {
    console.log("🌱 Seeding catalog_motivo_detencion...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogMotivoDetencion);

        await db.insert(catalogMotivoDetencion).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_motivo_detencion:", error);
    }
}

main();
