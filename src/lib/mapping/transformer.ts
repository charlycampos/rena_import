import { RENADESPPLE_COLUMNS } from './renadespple-columns';
import { DetainedPerson } from '@/lib/validation/schema';

export interface ParsedData {
    [key: string]: any;
}

/**
 * Transforma datos del formato PNP (Excel) al formato RENADESPPLE de 82 columnas
 * 
 * @param pnpData - Array de objetos parseados del Excel PNP
 * @returns Array de objetos con las 82 columnas RENADESPPLE
 */
export function transformPNPtoRENADESPPLE(pnpData: ParsedData[]): DetainedPerson[] {
    return pnpData.map((pnpRow, index) => {
        const renadesppleRow: any = {};

        // Crear un mapa normalizado de las claves del PNP para búsqueda flexible
        const normalizedPnpRow: { [key: string]: any } = {};
        for (const [key, value] of Object.entries(pnpRow)) {
            // Normalizar la clave: minúsculas, sin espacios, sin tildes
            const normalizedKey = key
                .toLowerCase()
                .replace(/\s+/g, '')
                .replace(/[áàäâ]/g, 'a')
                .replace(/[éèëê]/g, 'e')
                .replace(/[íìïî]/g, 'i')
                .replace(/[óòöô]/g, 'o')
                .replace(/[úùüû]/g, 'u')
                .replace(/ñ/g, 'n');
            normalizedPnpRow[normalizedKey] = value;
        }

        // Mapear cada columna según la definición
        for (const column of RENADESPPLE_COLUMNS) {
            // 1. Si tiene valor por defecto, usarlo
            if (column.defaultValue !== undefined) {
                renadesppleRow[column.key] = String(column.defaultValue);
            }
            // 2. Si tiene sourceField, buscar en el PNP normalizado
            else if (column.sourceField) {
                // Normalizar el sourceField para comparar
                const normalizedSourceField = column.sourceField
                    .toLowerCase()
                    .replace(/\s+/g, '')
                    .replace(/[áàäâ]/g, 'a')
                    .replace(/[éèëê]/g, 'e')
                    .replace(/[íìïî]/g, 'i')
                    .replace(/[óòöô]/g, 'o')
                    .replace(/[úùüû]/g, 'u')
                    .replace(/ñ/g, 'n');

                // Buscar el valor en el PNP normalizado
                const value = normalizedPnpRow[normalizedSourceField];
                renadesppleRow[column.key] = value !== null && value !== undefined ? String(value).trim() : '';
            }
            // 3. Sino, dejar vacío
            else {
                renadesppleRow[column.key] = '';
            }
        }

        // Preservar campos adicionales del PNP para compatibilidad
        // Estos se mantienen con sus claves originales para referencia
        const commonPnpFields = ['n', 'modalidad', 'nombreSubUnidad', 'numeroInforme', 'unidadPnpInterviniente', 'tipoDocumento', 'numeroDocumento', 'subTipoDelito'];
        for (const field of commonPnpFields) {
            const normalizedField = field.toLowerCase();
            if (normalizedPnpRow[normalizedField] !== undefined) {
                renadesppleRow[field] = String(normalizedPnpRow[normalizedField]);
            }
        }

        return renadesppleRow as DetainedPerson;
    });
}

/**
 * Obtiene el mapeo de campos PNP → RENADESPPLE
 * Útil para debugging y documentación
 */
export function getFieldMapping(): Map<string, string> {
    const mapping = new Map<string, string>();

    for (const column of RENADESPPLE_COLUMNS) {
        if (column.sourceField) {
            mapping.set(column.sourceField, column.key);
        }
    }

    return mapping;
}

/**
 * Muestra estadísticas de la transformación
 */
export function getTransformationStats(pnpData: ParsedData[]): {
    totalRows: number;
    mappedFields: number;
    emptyFields: number;
    defaultFields: number;
} {
    const mappedCount = RENADESPPLE_COLUMNS.filter(col => col.sourceField).length;
    const emptyCount = RENADESPPLE_COLUMNS.filter(col => !col.sourceField && !col.defaultValue).length;
    const defaultCount = RENADESPPLE_COLUMNS.filter(col => col.defaultValue !== undefined).length;

    return {
        totalRows: pnpData.length,
        mappedFields: mappedCount,
        emptyFields: emptyCount,
        defaultFields: defaultCount
    };
}
