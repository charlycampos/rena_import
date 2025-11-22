'use server';

import { parseExcel } from '@/lib/excel/parser';
import { validateData } from '@/lib/validation/validator';
import { getCatalogsForValidation } from './get-catalogs';

export async function uploadFile(formData: FormData) {
    const file = formData.get('file') as File;

    if (!file) {
        return { success: false, error: 'No file provided' };
    }

    try {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const data = await parseExcel(buffer);

        if (!Array.isArray(data)) {
            console.error('Parsed data is not an array:', data);
            return { success: false, error: 'El archivo no contiene datos válidos o no se pudo leer.' };
        }

        console.log(`📥 Archivo parseado: ${data.length} registros`)

            ;

        // Obtener catálogos de la BD
        const catalogs = await getCatalogsForValidation();

        if (!catalogs) {
            console.warn('⚠️ No se pudieron cargar los catálogos, validando solo campos obligatorios');
        }

        // Validar datos contra catálogos
        const validationResults = validateData(data, catalogs);
        console.log(`✅ Validación completada: ${validationResults.filter(r => r.valid).length}/${validationResults.length} válidos`);

        return { success: true, data: validationResults };
    } catch (error) {
        console.error('Error parsing file:', error);
        return { success: false, error: 'Failed to parse file' };
    }
}
