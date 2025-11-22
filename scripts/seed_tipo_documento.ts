import { db } from "../src/db";
import { catalogTipoDocumento } from "../src/db/schema";

const data = [
    { nombre: "NO ESPECIFICA", codigo: "0" },
    { nombre: "D.N.I.", codigo: "1" },
    { nombre: "C.P.I.", codigo: "2" },
    { nombre: "LIBRETA ELECTORAL", codigo: "3" },
    { nombre: "LIBRETA MILITAR", codigo: "4" },
    { nombre: "BOLETA MILITAR", codigo: "5" },
    { nombre: "CARNET UNIVERSITARIO", codigo: "6" },
    { nombre: "PARTIDA DE NACIMIENTO", codigo: "7" },
    { nombre: "PASAPORTE", codigo: "8" },
    { nombre: "CARNET EXTRANJERIA", codigo: "9" },
    { nombre: "BREVETE", codigo: "10" },
    { nombre: "OTROS", codigo: "11" },
];

async function main() {
    console.log("🌱 Seeding catalog_tipo_documento...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogTipoDocumento);

        await db.insert(catalogTipoDocumento).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_tipo_documento:", error);
    }
}

main();
