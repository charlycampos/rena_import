const Database = require('better-sqlite3');
const db = new Database('sqlite.db');

try {
    const rows = db.prepare('SELECT * FROM catalog_estado_civil').all();
    console.log('Estados Civiles en la base de datos:');
    console.table(rows);
} catch (error) {
    console.error('Error al consultar la base de datos:', error);
}
