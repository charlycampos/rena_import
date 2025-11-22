import { db } from "../src/db";
import { catalogAccionesTomadasMP } from "../src/db/schema";

const data = [
    { nombre: "NO SE ESPECIFICA", codigo: "0" },
    { nombre: "FORMALIZADA", codigo: "1" },
    { nombre: "ARCHIVO PROVISIONAL", codigo: "2" },
    { nombre: "ARCHIVO DEFINITIVO", codigo: "3" },
    { nombre: "DERIVADO", codigo: "4" },
    { nombre: "EN INVESTIGACION", codigo: "5" },
    { nombre: "OTROS", codigo: "6" },
    { nombre: "PRINCIPIO DE OPORTUNIDAD", codigo: "7" },
    { nombre: "PENDIENTE DE TRAMITE", codigo: "8" },
    { nombre: "INCOAACION DEL PROCESO INMEDIATO", codigo: "9" },
];

async function main() {
    console.log("🌱 Seeding catalog_acciones_tomadas_mp...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogAccionesTomadasMP);

        await db.insert(catalogAccionesTomadasMP).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_acciones_tomadas_mp:", error);
    }
}

main();
