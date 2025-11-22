import { db } from "../src/db";
import { catalogDistritoJudicial } from "../src/db/schema";

const data = [
    { codigo: "0000", nombre: "COBERTURA_NACIONAL" },
    { codigo: "0005", nombre: "DF_LIMA" },
    { codigo: "0006", nombre: "DF_LIMA_NORTE" },
    { codigo: "0007", nombre: "DF_LIMA_SUR" },
    { codigo: "0008", nombre: "DF_LIMA_ESTE" },
    { codigo: "0009", nombre: "DF_CALLAO" },
    { codigo: "0010", nombre: "DF_HUAURA" },
    { codigo: "0011", nombre: "DF_CAÑETE" },
    { codigo: "0012", nombre: "DF_AMAZONAS" },
    { codigo: "0013", nombre: "DF_ANCASH" },
    { codigo: "0014", nombre: "DF_APURIMAC" },
    { codigo: "0015", nombre: "DF_AREQUIPA" },
    { codigo: "0016", nombre: "DF_AYACUCHO" },
    { codigo: "0017", nombre: "DF_CAJAMARCA" },
    { codigo: "0019", nombre: "DF_HUANCAVELICA" },
    { codigo: "0021", nombre: "DF_ICA" },
    { codigo: "0022", nombre: "DF_JUNIN" },
    { codigo: "0023", nombre: "DF_LA_LIBERTAD" },
    { codigo: "0024", nombre: "DF_LAMBAYEQUE" },
    { codigo: "0025", nombre: "DF_LORETO" },
    { codigo: "0027", nombre: "DF_PUNO" },
    { codigo: "0028", nombre: "DF_SAN_MARTIN" },
    { codigo: "0030", nombre: "DF_UCAYALI" },
    { codigo: "0031", nombre: "DF_SANTA" },
    { codigo: "0035", nombre: "DF_PIURA" },
    { codigo: "0036", nombre: "DF_TUMBES" },
    { codigo: "0037", nombre: "DF_CUSCO" },
    { codigo: "0038", nombre: "DF_DE_MADRE_DE_DIOS" },
    { codigo: "0039", nombre: "DF_TACNA" },
    { codigo: "0040", nombre: "DF_MOQUEGUA" },
    { codigo: "0041", nombre: "DF_PASCO" },
    { codigo: "0042", nombre: "DF_HUANUCO" },
    { codigo: "0044", nombre: "DF_SULLANA" },
    { codigo: "0045", nombre: "DF_VENTANILLA" },
];

async function main() {
    console.log("🌱 Seeding catalog_distrito_judicial...");
    try {
        await db.delete(catalogDistritoJudicial);
        await db.insert(catalogDistritoJudicial).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_distrito_judicial:", error);
    }
}

main();
