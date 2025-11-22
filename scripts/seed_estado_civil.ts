import { db } from "../src/db";
import { catalogEstadoCivil } from "../src/db/schema";

const data = [
    { nombre: "NO ESPECIFICA", codigo: "0" },
    { nombre: "SOLTERO(A)", codigo: "1" },
    { nombre: "CASADO(A)", codigo: "2" },
    { nombre: "VIUDO", codigo: "3" },
    { nombre: "DIVORCIADO", codigo: "4" },
    { nombre: "CONVIVIENTE", codigo: "5" },
];

async function main() {
    console.log("🌱 Seeding catalog_estado_civil...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogEstadoCivil);

        await db.insert(catalogEstadoCivil).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_estado_civil:", error);
    }
}

main();
