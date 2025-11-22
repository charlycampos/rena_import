import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";
import * as fs from "fs";
import * as path from "path";

const dbPath = process.env.DB_FILE_NAME || "sqlite.db";
const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });

// Función para poblar catálogos desde el JSON extraído
export async function seedCatalogs() {
    const catalogsPath = path.join(process.cwd(), 'catalogs_extracted.json');

    if (!fs.existsSync(catalogsPath)) {
        console.error('❌ No se encontró catalogs_extracted.json');
        return;
    }

    const catalogs = JSON.parse(fs.readFileSync(catalogsPath, 'utf-8'));

    console.log('🌱 Poblando catálogos...\n');

    // Poblar cada catálogo
    const catalogMappings: { [key: string]: { table: any, field: string } } = {
        'DELITOS': { table: schema.catalogDelitos, field: 'nombre' },
        'PAISES': { table: schema.catalogPais, field: 'nombre' },
        'DEPARTAMENTO': { table: schema.catalogDepartamento, field: 'nombre' },
        'PROVINCIA': { table: schema.catalogProvincia, field: 'nombre' },
        'DISTRITO': { table: schema.catalogDistrito, field: 'nombre' },
        'Tipos de Documentos': { table: schema.catalogTipoDocumento, field: 'nombre' },
        'ESTADO CIVIL': { table: schema.catalogEstadoCivil, field: 'nombre' },
        'SEXO': { table: schema.catalogSexo, field: 'nombre' },
        'UNIDAD POLICIAL': { table: schema.catalogUnidadPolicial, field: 'nombre' },
        'SUB UNIDAD PNP': { table: schema.catalogSubUnidadPnp, field: 'nombre' },
        'MODALIDAD': { table: schema.catalogModalidad, field: 'nombre' },
        'MOTIVO DETENCION': { table: schema.catalogMotivoDetencion, field: 'nombre' },
    };

    for (const [catalogKey, catalogData] of Object.entries(catalogs)) {
        const mapping = catalogMappings[catalogKey];

        if (mapping && Array.isArray(catalogData)) {
            try {
                const unique = [...new Set(catalogData)]; // Eliminar duplicados
                const values = unique.map(item => ({ [mapping.field]: String(item).trim() }));

                // Insertar en lotes
                for (const value of values) {
                    try {
                        await db.insert(mapping.table).values(value).onConflictDoNothing();
                    } catch (e) {
                        // Ignorar duplicados silenciosamente
                    }
                }

                console.log(`✅ ${catalogKey}: ${values.length} registros`);
            } catch (error) {
                console.error(`❌ Error en ${catalogKey}:`, error);
            }
        }
    }

    console.log('\n🎉 Catálogos poblados exitosamente\n');
}
