import { db } from "../src/db";
import { catalogTiposLibertad } from "../src/db/schema";

const data = [
    { codigo: "0", nombre: "NO ESPECIFICA" },
    { codigo: "1", nombre: "LIBERTAD CONDICIONAL" },
    { codigo: "2", nombre: "LIBERTAD ART. 200" },
    { codigo: "3", nombre: "INDULTO" },
    { codigo: "4", nombre: "HOMONIMIA" },
    { codigo: "5", nombre: "PENA CUMPLIDA" },
    { codigo: "6", nombre: "TERMINACION ANTICIP. PROCESO" },
    { codigo: "7", nombre: "CONMUTACION PENA (26940)" },
    { codigo: "8", nombre: "ABSOLUCION" },
    { codigo: "9", nombre: "LIBERTAD ART. 137" },
    { codigo: "10", nombre: "DERECHO DE GRACIA" },
    { codigo: "11", nombre: "COMPARECENCIA" },
    { codigo: "12", nombre: "EXTENTO DE PENA" },
    { codigo: "13", nombre: "AMNISTIA" },
    { codigo: "14", nombre: "LIBERTAD INCONDICIONAL ART. 201" },
    { codigo: "15", nombre: "EXCLUSION PEN D.LEY 815" },
    { codigo: "16", nombre: "EXCLUSION PEN D.LEY 25582" },
    { codigo: "17", nombre: "SOBRESEIMIENTO" },
    { codigo: "18", nombre: "SUB-CONDICIONAL" },
    { codigo: "19", nombre: "COMPARECENCIA RESTRINGIDA" },
    { codigo: "20", nombre: "LIBERTAD INMEDIATA" },
    { codigo: "21", nombre: "PENA SUSPENDIDA" },
    { codigo: "22", nombre: "COMPARECENCIA SIMPLE" },
    { codigo: "23", nombre: "PRESTACION DE SERVICIOS A LA COMUNIDAD" },
    { codigo: "24", nombre: "SEMI LIBERTAD" },
    { codigo: "25", nombre: "NO HAY MERITO PARA PASAR A JUICIO ORAL" },
    { codigo: "26", nombre: "POR FALLECIMIENTO" },
    { codigo: "27", nombre: "LIBERTAD CONDICIONAL" },
    { codigo: "28", nombre: "ARRESTO DOMICILIARIO" },
    { codigo: "29", nombre: "COSA JUZGADA" },
    { codigo: "30", nombre: "PRESCRIPCION DE LA ACCION PENAL" },
    { codigo: "31", nombre: "RESERVA DEL FALLO CONDENATORIO" },
    { codigo: "32", nombre: "EXCESO DE DETENCION" },
    { codigo: "33", nombre: "CONVERSION DE PENA" },
    { codigo: "34", nombre: "OTRO TIPO DE LIBERTAD" },
    { codigo: "35", nombre: "SUSPENDIDA EN EJECUCION" },
    { codigo: "36", nombre: "VARIACION DEL MANDATO DE DETENCION" },
    { codigo: "37", nombre: "VENCIMIENTO DEL PLAZO DE DETENCION" },
    { codigo: "38", nombre: "NULIDAD DE SENTENCIA" },
    { codigo: "39", nombre: "PENA COMPURGADA" },
    { codigo: "40", nombre: "ADECUACION DE LA PENA" },
    { codigo: "41", nombre: "MANDATO SUPREMA" },
    { codigo: "42", nombre: "REVOCADO MANDATO DE DETENCION" },
    { codigo: "43", nombre: "LIBERTAD ANTICIPADA" },
    { codigo: "44", nombre: "PENA CUMPLIDA CON REDENCION" },
];

async function main() {
    console.log("🌱 Seeding catalog_tipos_libertad...");
    try {
        // Limpiar tabla antes de insertar
        await db.delete(catalogTiposLibertad);

        await db.insert(catalogTiposLibertad).values(data).onConflictDoNothing();
        console.log("✅ Done!");
    } catch (error) {
        console.error("❌ Error seeding catalog_tipos_libertad:", error);
    }
}

main();
