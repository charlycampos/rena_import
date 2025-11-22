const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

function normalizeText(text) {
    return text
        .trim()
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

try {
    const rows = db.prepare('SELECT nombre FROM catalog_estado_civil').all();
    const catalog = rows.map(r => r.nombre);

    console.log('--- Diagnóstico de Validación ---');
    console.log('Catálogo en BD:', catalog);

    const valorExcel = "SOLTERO(A)";
    const valorNormalizado = normalizeText(valorExcel);

    console.log(`\nValor a probar: "${valorExcel}"`);
    console.log(`Valor normalizado: "${valorNormalizado}"`);

    const match = catalog.find(item => normalizeText(item) === valorNormalizado);

    if (match) {
        console.log(`✅ ÉXITO: Se encontró coincidencia con "${match}"`);
    } else {
        console.log(`❌ FALLO: No se encontró coincidencia.`);
        console.log('Comparando carácter por carácter con la opción más cercana:');

        const opcionDB = "SOLTERO(A)"; // Asumimos que esta es la que debería coincidir
        const normDB = normalizeText(opcionDB);

        console.log(`\nBD Normalizado: "${normDB}"`);
        console.log(`Excel Normalizado: "${valorNormalizado}"`);

        console.log(`Longitud BD: ${normDB.length}`);
        console.log(`Longitud Excel: ${valorNormalizado.length}`);

        for (let i = 0; i < Math.max(normDB.length, valorNormalizado.length); i++) {
            const c1 = normDB.charCodeAt(i);
            const c2 = valorNormalizado.charCodeAt(i);
            if (c1 !== c2) {
                console.log(`Diferencia en índice ${i}: BD=${c1} ('${normDB[i]}'), Excel=${c2} ('${valorNormalizado[i]}')`);
            }
        }
    }

} catch (error) {
    console.error('Error:', error);
}
