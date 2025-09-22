const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./sweetshop.db');

db.all("SELECT COUNT(*) as count FROM sweets", [], (err, rows) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Total sweets in database:', rows[0].count);
    }
});

db.all("SELECT name, category, price, quantity FROM sweets LIMIT 5", [], (err, rows) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Sample sweets:');
        rows.forEach(row => {
            console.log(`- ${row.name} (${row.category}): $${row.price}, qty: ${row.quantity}`);
        });
    }
    db.close();
});