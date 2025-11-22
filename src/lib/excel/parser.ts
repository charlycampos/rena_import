import * as XLSX from 'xlsx';

export interface ParsedData {
    [key: string]: any;
}

// Función para convertir fechas seriales de Excel a DD/MM/AAAA
function excelDateToJSDate(serial: number): string {
    // Excel guarda fechas como días desde 1900-01-01
    const utc_days = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    const date_info = new Date(utc_value * 1000);

    const day = String(date_info.getUTCDate()).padStart(2, '0');
    const month = String(date_info.getUTCMonth() + 1).padStart(2, '0');
    const year = date_info.getUTCFullYear();

    return `${day}/${month}/${year}`;
}

// Detectar si un valor es una fecha serial de Excel
function isExcelDate(value: any): boolean {
    return typeof value === 'number' && value > 1000 && value < 100000;
}

export async function parseExcel(buffer: Buffer): Promise<ParsedData[]> {
    try {
        const workbook = XLSX.read(buffer, { type: 'buffer', cellDates: false });

        if (workbook.SheetNames.length === 0) {
            console.error('No sheets found in workbook');
            return [];
        }

        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        if (!sheet) {
            console.error(`Sheet ${sheetName} not found`);
            return [];
        }

        const jsonData = XLSX.utils.sheet_to_json<ParsedData>(sheet, { raw: false });

        // Convertir fechas seriales a formato DD/MM/AAAA
        const processedData = jsonData.map(row => {
            const processedRow: ParsedData = {};

            for (const [key, value] of Object.entries(row)) {
                // Convertir fechas si es necesario
                if (isExcelDate(value)) {
                    processedRow[key] = excelDateToJSDate(value as number);
                } else {
                    processedRow[key] = value;
                }
            }

            return processedRow;
        });

        console.log(`Parsed ${processedData.length} rows from Excel with date conversion`);
        return processedData;
    } catch (e) {
        console.error('Error in parseExcel:', e);
        return [];
    }
}
