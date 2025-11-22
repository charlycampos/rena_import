import { db } from "../src/db";
import { catalogSituacionJuridicaPJ } from "../src/db/schema";

const data = [
    { codigo: "0", nombre: "No Especifica" },
    { codigo: "1", nombre: "Libertad" },
    { codigo: "2", nombre: "Comparecencia" },
    { codigo: "3", nombre: "Detenido" },
    { codigo: "4", nombre: "Prisión Preventiva" },
];

async function main() {
    console.log("🌱 Seeding catalog_situacion_juridica_pj...");
    try {
        await db.delete(catalogSituacionJuridicaPJ);
        await db.insert(catalogSituacionJuridicaPJ).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_situacion_juridica_pj:", error);
    }
}

main();
