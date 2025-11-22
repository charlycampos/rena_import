const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

// Datos de países con sus códigos según RENADESPPLE
const paisesConCodigos = [
    { nombre: 'NO ESPECIFICA', codigo: '0000' },
    { nombre: 'AFRICA', codigo: '3000' },
    { nombre: 'ANGOLA', codigo: '3001' },
    { nombre: 'ARGELIA', codigo: '3002' },
    { nombre: 'BENIN', codigo: '3003' },
    { nombre: 'BOTSWANA', codigo: '3004' },
    { nombre: 'BURKINA PASO', codigo: '3005' },
    { nombre: 'BURUNDI', codigo: '3006' },
    { nombre: 'CABO VERDE', codigo: '3007' },
    { nombre: 'CAMERUN', codigo: '3008' },
    { nombre: 'CHAD', codigo: '3009' },
    { nombre: 'CONGO REP DEL', codigo: '3010' },
    { nombre: 'COSTA DE MARFIL', codigo: '3011' },
    { nombre: 'EGIPTO', codigo: '3013' },
    { nombre: 'ETIOPIA', codigo: '3014' },
    { nombre: 'GABON', codigo: '3015' },
    { nombre: 'GAMBIA', codigo: '3016' },
    { nombre: 'GHANA', codigo: '3017' },
    { nombre: 'GUINEA', codigo: '3018' },
    { nombre: 'GUINEA ECUATORIAL', codigo: '3019' },
    { nombre: 'GUINEA BISSAU', codigo: '3020' },
    { nombre: 'ISLAS COMORES', codigo: '3021' },
    { nombre: 'KENYA', codigo: '3022' },
    { nombre: 'LESOTHO', codigo: '3023' },
    { nombre: 'LIBERIA', codigo: '3024' },
    { nombre: 'LIBIA', codigo: '3025' },
    { nombre: 'MADAGASCAR', codigo: '3026' },
    { nombre: 'MALAWI', codigo: '3027' },
    { nombre: 'MALI', codigo: '3028' },
    { nombre: 'MARRUECOS', codigo: '3029' },
    { nombre: 'MAURITANIA', codigo: '3030' },
    { nombre: 'MOZAMBIQUE', codigo: '3031' },
    { nombre: 'NAMIBIA', codigo: '3032' },
    { nombre: 'NIGER', codigo: '3033' },
    { nombre: 'NIGERIA', codigo: '3034' },
    { nombre: 'REP. CENTROAFRICANA', codigo: '3035' },
    { nombre: 'RUANDA', codigo: '3036' },
    { nombre: 'SANTO TOME Y PRINCIPE', codigo: '3037' },
    { nombre: 'SENEGAL', codigo: '3038' },
    { nombre: 'SEYCHELLES', codigo: '3039' },
    { nombre: 'SIERRA LEONA', codigo: '3040' },
    { nombre: 'SOMALIA', codigo: '3041' },
    { nombre: 'SUAZILANDIA', codigo: '3042' },
    { nombre: 'SUDAFRICA', codigo: '3043' },
    { nombre: 'SUDAN', codigo: '3044' },
    { nombre: 'TANZANIA', codigo: '3045' },
    { nombre: 'TOGO', codigo: '3046' },
    { nombre: 'TUNEZ', codigo: '3047' },
    { nombre: 'UGANDA', codigo: '3048' },
    { nombre: 'ZAIRE', codigo: '3049' },
    { nombre: 'ZAMBIA', codigo: '3050' },
    { nombre: 'ZIMBABWE', codigo: '3051' },
    { nombre: 'OTROS PAISES DE AFRICA', codigo: '3099' },
    { nombre: 'AMERICA', codigo: '4000' },
    { nombre: 'ANTIGUA BERMUDA', codigo: '4001' },
    { nombre: 'ARGENTINA', codigo: '4002' },
    { nombre: 'BAHAMAS', codigo: '4003' },
    { nombre: 'BARBADOS', codigo: '4004' },
    { nombre: 'BELICE', codigo: '4005' },
    { nombre: 'BOLIVIA', codigo: '4006' },
    { nombre: 'BRASIL', codigo: '4007' },
    { nombre: 'CANADA', codigo: '4008' },
    { nombre: 'CHILE', codigo: '4009' },
    { nombre: 'COLOMBIA', codigo: '4010' },
    { nombre: 'COSTA RICA', codigo: '4011' },
    { nombre: 'CUBA', codigo: '4012' },
    { nombre: 'DOMINICA', codigo: '4013' },
    { nombre: 'ECUADOR', codigo: '4014' },
    { nombre: 'EL SALVADOR', codigo: '4015' },
    { nombre: 'EE.UU.', codigo: '4016' },
    { nombre: 'GRANADA', codigo: '4017' },
    { nombre: 'GUATEMALA', codigo: '4018' },
    { nombre: 'GUYANA', codigo: '4019' },
    { nombre: 'GUYANA FRANCESA', codigo: '4020' },
    { nombre: 'HAITI', codigo: '4021' },
    { nombre: 'HONDURAS', codigo: '4022' },
    { nombre: 'JAMAICA', codigo: '4023' },
    { nombre: 'MEXICO', codigo: '4024' },
    { nombre: 'NICARAGUA', codigo: '4025' },
    { nombre: 'PANAMA', codigo: '4026' },
    { nombre: 'PARAGUAY', codigo: '4027' },
    { nombre: 'PERU', codigo: '4028' },
    { nombre: 'PUERTO RICO', codigo: '4029' },
    { nombre: 'REPUBLICA DOMINICANA', codigo: '4030' },
    { nombre: 'SAN CRISTOBAL Y NEVIS', codigo: '4031' },
    { nombre: 'SAN VICENTE Y LAS GRANADINAS', codigo: '4032' },
    { nombre: 'SANTA LUCIA', codigo: '4033' },
    { nombre: 'SURINAME', codigo: '4034' },
    { nombre: 'TRINIDAD Y TOBAGO', codigo: '4035' },
    { nombre: 'URUGUAY', codigo: '4036' },
    { nombre: 'VENEZUELA', codigo: '4037' },
    { nombre: 'SURINAM', codigo: '4038' },
    { nombre: 'OTROS PAISES DE AMERICA', codigo: '4099' },
    { nombre: 'ASIA', codigo: '5000' },
    { nombre: 'AFGANISTAN', codigo: '5001' },
    { nombre: 'ARABIA SAUDITA', codigo: '5002' },
    { nombre: 'BAHERIN', codigo: '5003' },
    { nombre: 'BANGLADESH', codigo: '5004' },
    { nombre: 'BIRMANIA', codigo: '5005' },
    { nombre: 'BRUNEI', codigo: '5006' },
    { nombre: 'BUTAN', codigo: '5007' },
    { nombre: 'CHINA', codigo: '5008' },
    { nombre: 'CHIPRE', codigo: '5009' },
    { nombre: 'COREA DEL SUR', codigo: '5010' },
    { nombre: 'COREA DEL NORTE', codigo: '5011' },
    { nombre: 'EMIRATO ARABES UNIDOS', codigo: '5012' },
    { nombre: 'FILIPINAS', codigo: '5013' },
    { nombre: 'INDIA', codigo: '5014' },
    { nombre: 'INDONESIA', codigo: '5015' },
    { nombre: 'IRAK', codigo: '5016' },
    { nombre: 'IRAN', codigo: '5017' },
    { nombre: 'ISLAS MALDIVAS', codigo: '5018' },
    { nombre: 'ISRAEL', codigo: '5019' },
    { nombre: 'JAPON', codigo: '5020' },
    { nombre: 'JORDANIA', codigo: '5021' },
    { nombre: 'KAMPUCHEA', codigo: '5022' },
    { nombre: 'KUWAIT', codigo: '5023' },
    { nombre: 'LAOS', codigo: '5024' },
    { nombre: 'LIBANO', codigo: '5025' },
    { nombre: 'MALASIA', codigo: '5026' },
    { nombre: 'MONGOLIA', codigo: '5027' },
    { nombre: 'NEPAL', codigo: '5028' },
    { nombre: 'OMAN', codigo: '5029' },
    { nombre: 'PAKISTAN', codigo: '5030' },
    { nombre: 'QATAR', codigo: '5031' },
    { nombre: 'SINGAPUR', codigo: '5032' },
    { nombre: 'SIRIA', codigo: '5033' },
    { nombre: 'SRI LANKA (CEILAN)', codigo: '5034' },
    { nombre: 'TAILANDIA', codigo: '5035' },
    { nombre: 'TAIWAN', codigo: '5036' },
    { nombre: 'TURQUIA', codigo: '5037' },
    { nombre: 'VIETNAM', codigo: '5038' },
    { nombre: 'YEMEN DEL SUR', codigo: '5039' },
    { nombre: 'YEMEN DEL NORTE', codigo: '5040' },
    { nombre: 'OTROS PAISES DEL ASIA', codigo: '5099' },
    { nombre: 'EUROPA', codigo: '6000' },
    { nombre: 'ALBANIA', codigo: '6001' },
    { nombre: 'ALEMANIA', codigo: '6002' },
    { nombre: 'ANDORRA', codigo: '6003' },
    { nombre: 'AUSTRIA', codigo: '6004' },
    { nombre: 'BELGICA', codigo: '6005' },
    { nombre: 'BULGARIA', codigo: '6006' },
    { nombre: 'CHECOSLOVAQUIA', codigo: '6007' },
    { nombre: 'DINAMARCA', codigo: '6008' },
    { nombre: 'ESPANA', codigo: '6009' },
    { nombre: 'FINLANDIA', codigo: '6010' },
    { nombre: 'FRANCIA', codigo: '6011' },
    { nombre: 'GRECIA', codigo: '6012' },
    { nombre: 'HUNGRIA', codigo: '6013' },
    { nombre: 'IRLANDA', codigo: '6014' },
    { nombre: 'ISLANDIA', codigo: '6015' },
    { nombre: 'ITALIA', codigo: '6016' },
    { nombre: 'LIECHTENSTEIN', codigo: '6017' },
    { nombre: 'LUXEMBURGO', codigo: '6018' },
    { nombre: 'MALTA', codigo: '6019' },
    { nombre: 'MONACO', codigo: '6020' },
    { nombre: 'NORUEGA', codigo: '6021' },
    { nombre: 'PAISES BAJOS', codigo: '6022' },
    { nombre: 'POLONIA', codigo: '6023' },
    { nombre: 'PORTUGAL', codigo: '6024' },
    { nombre: 'REINO UNIDO', codigo: '6025' },
    { nombre: 'RUMANIA', codigo: '6026' },
    { nombre: 'SAN MARINO', codigo: '6027' },
    { nombre: 'SUECIA', codigo: '6028' },
    { nombre: 'SUIZA', codigo: '6029' },
    { nombre: 'URSS', codigo: '6030' },
    { nombre: 'VATICANO', codigo: '6031' },
    { nombre: 'YUGOSLAVIA', codigo: '6032' },
    { nombre: 'OTROS PAISES DE EUROPA', codigo: '6099' },
    { nombre: 'OCEANIA', codigo: '7000' },
    { nombre: 'AUSTRALIA', codigo: '7001' },
    { nombre: 'NUEVA ZELANDIA', codigo: '7002' },
    { nombre: 'SAMOA OCCIDENTAL', codigo: '7003' },
    { nombre: 'GROENLANDIA', codigo: '7004' },
    { nombre: 'HOLANDA', codigo: '7005' },
    { nombre: 'RUSIA', codigo: '7006' },
    { nombre: 'LETONIA', codigo: '7007' },
    { nombre: 'UCRANIA', codigo: '7008' },
    { nombre: 'ESTONIA', codigo: '7009' },
    { nombre: 'CROACIA', codigo: '7010' },
    { nombre: 'ESLOVENIA', codigo: '7011' },
    { nombre: 'REPUBLICA DE LITUANIA', codigo: '7012' },
    { nombre: 'ESLOVAQUIA', codigo: '7013' },
    { nombre: 'SERBIA', codigo: '7014' },
    { nombre: 'REPUBLICA DE MONTENEGRO', codigo: '7015' },
    { nombre: 'LATVIA', codigo: '7016' },
    { nombre: 'REPUBLICA DE MACEDONIA', codigo: '7017' },
    { nombre: 'CURAZAO', codigo: '7018' }
];

console.log('🔄 Iniciando actualización de códigos de países...\n');

const updateStmt = db.prepare('UPDATE catalog_pais SET codigo = ? WHERE nombre = ?');
const insertStmt = db.prepare('INSERT INTO catalog_pais (nombre, codigo, activo) VALUES (?, ?, 1)');

let updated = 0;
let inserted = 0;
let notFound = [];

const processCountries = db.transaction(() => {
    for (const pais of paisesConCodigos) {
        // Intentar actualizar primero
        const result = updateStmt.run(pais.codigo, pais.nombre);

        if (result.changes > 0) {
            updated++;
            console.log(`   ✓ Actualizado: ${pais.nombre.padEnd(30)} → ${pais.codigo}`);
        } else {
            // Si no existe, intentar insertar
            try {
                insertStmt.run(pais.nombre, pais.codigo);
                inserted++;
                console.log(`   + Insertado: ${pais.nombre.padEnd(30)} → ${pais.codigo}`);
            } catch (error) {
                notFound.push(pais.nombre);
                console.log(`   ✗ Error: ${pais.nombre}`);
            }
        }
    }
});

try {
    processCountries();

    console.log('\n📊 Resumen de actualización:');
    console.log(`   ✅ Países actualizados: ${updated}`);
    console.log(`   ➕ Países insertados: ${inserted}`);
    console.log(`   ❌ Errores: ${notFound.length}`);

    if (notFound.length > 0) {
        console.log('\n⚠️  Países no encontrados/con error:');
        notFound.forEach(nombre => console.log(`     - ${nombre}`));
    }

    // Verificar países sin código
    const sinCodigo = db.prepare('SELECT COUNT(*) as count FROM catalog_pais WHERE codigo IS NULL').get();
    console.log(`\n📋 Países sin código: ${sinCodigo.count}`);

    if (sinCodigo.count > 0) {
        console.log('\n🔍 Países sin código en la base de datos:');
        const paisesSinCodigo = db.prepare('SELECT nombre FROM catalog_pais WHERE codigo IS NULL ORDER BY nombre LIMIT 20').all();
        paisesSinCodigo.forEach(p => console.log(`     - ${p.nombre}`));
        if (sinCodigo.count > 20) {
            console.log(`     ... y ${sinCodigo.count - 20} más`);
        }
    }

    console.log('\n✅ Proceso completado exitosamente');

} catch (error) {
    console.error('\n❌ Error durante el proceso:', error);
} finally {
    db.close();
}
