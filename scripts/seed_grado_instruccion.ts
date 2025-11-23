import { db } from "../src/db";
import { catalogGradoInstruccion } from "../src/db/schema";

const data = [
    { nombre: "NO REGISTRA", codigo: "n" },
    { nombre: "ANALFABETO", codigo: "a" },
    { nombre: "PRIMARIA", codigo: "p" },
    { nombre: "SECUNDARIA", codigo: "s" },
    { nombre: "SUPERIOR", codigo: "su" },
    { nombre: "TECNICO", codigo: "t" },
];

async function main() {
    console.log("🌱 Seeding catalog_grado_instruccion...");
    try {
        // Limpiar tabla antes de insertar para corregir datos erróneos
        await db.delete(catalogGradoInstruccion);

        await db.insert(catalogGradoInstruccion).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_grado_instruccion:", error);
    }
}

main();
