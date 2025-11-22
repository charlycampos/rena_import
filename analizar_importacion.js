const XLSX = require('xlsx');
const fs = require('fs');

console.log('📊 ANÁLISIS DE ARCHIVO IMPORTACION.XLSX\n');
console.log('='.repeat(80));

const workbook = XLSX.readFile('importacion.xlsx');

console.log(`\n📄 Hojas disponibles: ${workbook.SheetNames.join(', ')}\n`);

workbook.SheetNames.forEach((sheetName, sheetIndex) => {
    console.log('='.repeat(80));
    console.log(`\n📋 HOJA ${sheetIndex + 1}: "${sheetName}"\n`);
    console.log('='.repeat(80));

    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { defval: null, header: 1 });

    console.log(`Total de filas: ${data.length}`);

    if (data.length > 0) {
        // Mostrar encabezados
        console.log('\n📌 ENCABEZADOS (Primera fila):');
        console.log('-'.repeat(80));
        const headers = data[0];
        headers.forEach((header, idx) => {
            console.log(`   Columna ${String(idx + 1).padStart(2)}: ${header}`);
        });

        // Contar columnas
        const numColumnas = headers.filter(h => h !== null && h !== undefined && h !== '').length;
        console.log(`\n📊 Total de columnas con datos: ${numColumnas}`);

        // Mostrar primeras 5 filas de datos (sin el encabezado)
        console.log('\n📝 PRIMERAS 5 FILAS DE DATOS:');
        console.log('-'.repeat(80));
        for (let i = 1; i <= Math.min(5, data.length - 1); i++) {
            console.log(`\n🔹 Fila ${i}:`);
            const row = data[i];
            headers.forEach((header, idx) => {
                if (header && row[idx] !== null && row[idx] !== undefined && row[idx] !== '') {
                    const value = row[idx];
                    console.log(`   ${String(header).padEnd(35)}: ${value}`);
                }
            });
        }

        // Mostrar una fila del medio
        if (data.length > 10) {
            const midIndex = Math.floor(data.length / 2);
            console.log(`\n📝 FILA DEL MEDIO (Fila ${midIndex}):`);
            console.log('-'.repeat(80));
            const row = data[midIndex];
            headers.forEach((header, idx) => {
                if (header && row[idx] !== null && row[idx] !== undefined && row[idx] !== '') {
                    const value = row[idx];
                    console.log(`   ${String(header).padEnd(35)}: ${value}`);
                }
            });
        }

        // Análisis de tipos de datos
        console.log('\n📊 ANÁLISIS DE COLUMNAS:');
        console.log('-'.repeat(80));
        headers.forEach((header, idx) => {
            if (header) {
                const valores = [];
                for (let i = 1; i < Math.min(data.length, 50); i++) {
                    if (data[i][idx] !== null && data[i][idx] !== undefined && data[i][idx] !== '') {
                        valores.push(data[i][idx]);
                    }
                }

                if (valores.length > 0) {
                    const ejemplo = valores[0];
                    const tipo = typeof ejemplo;
                    const longitudPromedio = valores.reduce((sum, v) => sum + String(v).length, 0) / valores.length;

                    console.log(`\n   ${header}:`);
                    console.log(`      Tipo: ${tipo}`);
                    console.log(`      Longitud promedio: ${longitudPromedio.toFixed(1)} caracteres`);
                    console.log(`      Ejemplo: "${ejemplo}"`);
                    if (valores.length > 1) {
                        console.log(`      Otro ejemplo: "${valores[Math.min(1, valores.length - 1)]}"`);
                    }
                }
            }
        });

        // Guardar datos raw en JSON para análisis más detallado
        const outputData = {
            nombreHoja: sheetName,
            totalFilas: data.length,
            encabezados: headers,
            primerasFilas: data.slice(0, 6),
            ultimasFilas: data.slice(-3)
        };

        const outputFile = `importacion_analisis_${sheetName.replace(/[^a-zA-Z0-9]/g, '_')}.json`;
        fs.writeFileSync(outputFile, JSON.stringify(outputData, null, 2));
        console.log(`\n💾 Datos guardados en: ${outputFile}`);
    }
});

console.log('\n' + '='.repeat(80));
console.log('✅ Análisis completado');
console.log('='.repeat(80));
