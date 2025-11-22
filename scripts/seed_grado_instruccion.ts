import { db } from "../src/db";
import { catalogGradoInstruccion } from "../src/db/schema";

const data = [
    { nombre: "n", codigo: "NO REGISTRA" },
    { nombre: "a", codigo: "ANALFABETO" },
    { nombre: "p", codigo: "PRIMARIA" },
    { nombre: "s", codigo: "SECUNDARIA" },
    { nombre: "su", codigo: "SUPERIOR" },
    { nombre: "t", codigo: "TECNICO" },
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
