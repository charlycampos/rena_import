import * as XLSX from 'xlsx';
import * as fs from 'fs';

const filePath = 'd:\\Usuarios\\ccampos\\Documents\\Python Scripts\\rena_import\\ubigeo.xlsx';

function inspectUbigeo() {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    console.log(`Hoja: ${sheetName}`);
    console.log('Encabezados:', data[0]);
    console.log('Primeras 3 filas:', data.slice(1, 4));
}

inspectUbigeo();
