const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./sweetshop.db');

db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, tables) => {
    if (err) {
        console.error('Error getting tables:', err.message);
    } else {
        console.log('Tables in database:', tables.map(t => t.name));
    }
    
    // Check sweets table structure
    db.all("PRAGMA table_info(sweets)", [], (err, columns) => {
        if (err) {
            console.error('Error getting sweets table info:', err.message);
        } else {
            console.log('Sweets table columns:');
            columns.forEach(col => {
                console.log(`- ${col.name}: ${col.type}`);
            });
        }
        db.close();
    });
});