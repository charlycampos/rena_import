const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'archivoPNP.xlsx');
const workbook = XLSX.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet, { header: 1 }); // Get raw rows

if (data.length > 0) {
    console.log('HEADERS:', JSON.stringify(data[0], null, 2));
    if (data.length > 1) {
        console.log('FIRST ROW:', JSON.stringify(data[1], null, 2));
    }
} else {
    console.log('Empty file');
}
