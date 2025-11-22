const XLSX = require('xlsx');
const path = require('path');

const excelPath = path.join(__dirname, 'archivoPNP.xlsx');

console.log('📊 Extrayendo relaciones Delito → Modalidad...\n');

// Leer Excel
const workbook = XLSX.readFile(excelPath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(sheet);

// Mapa: Delito → Set de Modalidades
const delitoModalidades = new Map();

data.forEach(row => {
    const delito = row['TIPO DELITO'];
    const modalidad = row['MODALIDAD'];

    if (delito && modalidad) {
        const delitoNorm = String(delito).trim().toUpperCase();
        const modalidadNorm = String(modalidad).trim().toUpperCase();

        if (!delitoModalidades.has(delitoNorm)) {
            delitoModalidades.set(delitoNorm, new Set());
        }
        delitoModalidades.get(delitoNorm).add(modalidadNorm);
    }
});

console.log(`✅ Encontrados ${delitoModalidades.size} delitos con modalidades\n`);

// Mostrar resumen
console.log('📋 RESUMEN POR DELITO:');
console.log('='.repeat(70));

const sorted = Array.from(delitoModalidades.entries()).sort((a, b) => b[1].size - a[1].size);

sorted.forEach(([delito, modalidades], idx) => {
    if (idx < 15) {  // Mostrar primeros 15
        console.log(`\n${delito} (${modalidades.size} modalidades):`);
        Array.from(modalidades).slice(0, 5).forEach(mod => {
            console.log(`  • ${mod}`);
        });
        if (modalidades.size > 5) {
            console.log(`  ... y ${modalidades.size - 5} más`);
        }
    }
});

// Estadísticas
const totalCombinaciones = sorted.reduce((sum, [, mods]) => sum + mods.size, 0);
console.log('\n' + '='.repeat(70));
console.log('📊 ESTADÍSTICAS:');
console.log(`   Total delitos: ${delitoModalidades.size}`);
console.log(`   Total combinaciones: ${totalCombinaciones}`);
console.log(`   Promedio modalidades por delito: ${(totalCombinaciones / delitoModalidades.size).toFixed(1)}`);

// Guardar JSON para referencia
const fs = require('fs');
const output = {};
sorted.forEach(([delito, modalidades]) => {
    output[delito] = Array.from(modalidades).sort();
});

fs.writeFileSync('delito_modalidad_map.json', JSON.stringify(output, null, 2));
console.log('\n💾 Guardado en: delito_modalidad_map.json');
