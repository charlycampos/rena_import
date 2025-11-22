const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

const estados = [
    'NO ESPECIFICA',
    'SOLTERO(A)',
    'CASADO(A)',
    'VIUDO',
    'DIVORCIADO',
    'CONVIVIENTE'
];

const insert = db.prepare('INSERT OR IGNORE INTO catalog_estado_civil (nombre) VALUES (?)');

const insertMany = db.transaction((cats) => {
    for (const cat of cats) insert.run(cat);
});

try {
    insertMany(estados);
    console.log('Estados civiles insertados correctamente.');
} catch (error) {
    console.error('Error al insertar:', error);
}
