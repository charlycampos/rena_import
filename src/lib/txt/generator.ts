import { DetainedPerson } from '@/lib/validation/schema';
import { RENADESPPLE_COLUMNS } from '@/lib/mapping/renadespple-columns';
import { Catalogs } from '@/lib/validation/validator';

/**
 * Convierte una fecha DD/MM/AAAA a número serial de Excel
 * Excel cuenta días desde 01/01/1900
 */
function dateToExcelSerial(dateStr: string): string {
    if (!dateStr || dateStr.trim() === '') return '';

    try {
        // Formato esperado: DD/MM/AAAA
        const parts = dateStr.trim().split('/');
        if (parts.length !== 3) return dateStr; // Si no tiene el formato, devolver como está

        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);

        if (isNaN(day) || isNaN(month) || isNaN(year)) return dateStr;

        // Crear fecha
        const date = new Date(year, month - 1, day);
        const baseDate = new Date(1900, 0, 1);

        // Calcular diferencia en días + 2 (ajuste de Excel)
        const diffTime = date.getTime() - baseDate.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 2;

        return diffDays.toString();
    } catch (error) {
        console.warn(`Error convirtiendo fecha "${dateStr}":`, error);
        return dateStr;
    }
}

/**
 * Obtiene el código de un valor de catálogo
 * Si no encuentra el código, devuelve el valor original
 */
function getCatalogCode(
    value: string | undefined,
    catalogKey: string,
    catalogs: Catalogs
): string {
    if (!value || value.trim() === '') return '';

    const trimmedValue = value.trim();

    // Mapear cada catalogKey a su mapa de códigos
    const codeMap: { [key: string]: Map<string, string> | undefined } = {
        'pais': catalogs.codigosPaises,
        'tipoDocumento': catalogs.codigosTiposDocumento,
        'estadoCivil': catalogs.codigosEstadosCiviles,
        'sexo': catalogs.codigosSexos,
        'unidadPolicial': catalogs.codigosUnidadesPoliciales,
        'motivoDetencion': catalogs.codigosMotivoDetencion,
        'departamento': catalogs.codigosDepartamentos,
        'provincia': catalogs.codigosProvincias,
        'distrito': catalogs.codigosDistritos,
    };

    const map = codeMap[catalogKey];
    if (!map) {
        // Si no hay mapa de códigos, devolver el valor original
        return trimmedValue;
    }

    // Buscar el código
    const code = map.get(trimmedValue);
    return code !== undefined ? code : trimmedValue;
}

/**
 * Genera el contenido del archivo TXT en formato RENADESPPLE
 * 
 * Características:
 * - 82 columnas delimitadas por TAB
 * - Nombres convertidos a códigos usando catálogos
 * - Fechas convertidas a números seriales de Excel
 * - Valores vacíos como string vacío
 * 
 * @param data - Array de registros validados
 * @param catalogs - Catálogos con códigos para conversión
 * @returns String con el contenido del archivo TXT
 */
export function generateTxtContent(data: DetainedPerson[], catalogs: Catalogs | null): string {
    if (!data || data.length === 0) {
        return '';
    }

    const rows = data.map((person) => {
        const values: string[] = [];

        // Generar valores para cada una de las 82 columnas en orden
        for (const column of RENADESPPLE_COLUMNS) {
            let value = person[column.key as keyof DetainedPerson];
            let outputValue = '';

            // Convertir valor según el tipo de columna
            if (value !== undefined && value !== null && value !== '') {
                const strValue = String(value).trim();

                if (column.type === 'catalog' && column.catalogKey && catalogs) {
                    // Convertir nombre a código
                    outputValue = getCatalogCode(strValue, column.catalogKey, catalogs);
                } else if (column.type === 'date') {
                    // Convertir fecha a serial de Excel
                    outputValue = dateToExcelSerial(strValue);
                } else {
                    // Texto normal
                    outputValue = strValue;
                }
            }

            values.push(outputValue);
        }

        // Unir con TAB
        return values.join('\t');
    });

    // Unir filas con salto de línea
    return rows.join('\n');
}

/**
 * Obtiene estadísticas del archivo generado
 */
export function getExportStats(data: DetainedPerson[]): {
    totalRecords: number;
    totalColumns: number;
    emptyFields: number;
} {
    let emptyCount = 0;

    data.forEach(person => {
        RENADESPPLE_COLUMNS.forEach(col => {
            const value = person[col.key as keyof DetainedPerson];
            if (!value || String(value).trim() === '') {
                emptyCount++;
            }
        });
    });

    return {
        totalRecords: data.length,
        totalColumns: RENADESPPLE_COLUMNS.length,
        emptyFields: emptyCount
    };
}
