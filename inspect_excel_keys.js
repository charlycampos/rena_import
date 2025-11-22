const XLSX = require('xlsx');
const path = require('path');

const filePath = path.join(__dirname, 'archivoPNP.xlsx');
const workbook = XLSX.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet); // Default: array of objects

if (data.length > 0) {
    console.log('COLUMNS FOUND:', Object.keys(data[0]));
} else {
    console.log('Empty file');
}
