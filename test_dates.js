function excelDateToJSDate(serial) {
    const utc_days = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    const date_info = new Date(utc_value * 1000);

    const day = String(date_info.getUTCDate()).padStart(2, '0');
    const month = String(date_info.getUTCMonth() + 1).padStart(2, '0');
    const year = date_info.getUTCFullYear();

    return `${day}/${month}/${year}`;
}

console.log('Test conversión de fechas Excel:');
console.log('44540 =', excelDateToJSDate(44540));
console.log('44542 =', excelDateToJSDate(44542));
console.log('44550 =', excelDateToJSDate(44550));
console.log('44531 =', excelDateToJSDate(44531));
