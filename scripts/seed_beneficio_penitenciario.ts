import { db } from "../src/db";
import { catalogBeneficioPenitenciario } from "../src/db/schema";

const data = [
    { codigo: "00", nombre: "No Especifica" },
    { codigo: "SL", nombre: "Semi Libertad" },
    { codigo: "LC", nombre: "Libertad Condicional" },
];

async function main() {
    console.log("🌱 Seeding catalog_beneficio_penitenciario...");
    try {
        await db.delete(catalogBeneficioPenitenciario);
        await db.insert(catalogBeneficioPenitenciario).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_beneficio_penitenciario:", error);
    }
}

main();
