const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

const motivos = [
    'NO ESPECIFICA',
    'MANDATO JUDICIAL',
    'RQ',
    'FLAGRANCIA',
    'DETENCION PRELIMINAR',
    'OTROS'
];

const insert = db.prepare('INSERT OR IGNORE INTO catalog_motivo_detencion (nombre) VALUES (?)');

const insertMany = db.transaction((cats) => {
    for (const cat of cats) insert.run(cat);
});

try {
    insertMany(motivos);
    console.log('Motivos de detención insertados correctamente.');
} catch (error) {
    console.error('Error al insertar:', error);
}
