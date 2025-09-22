const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./sweetshop.db');

const sweets = [
    {
        name: 'Milk Chocolate Bar',
        category: 'Chocolate',
        price: 2.99,
        quantity: 50,
        description: 'Rich creamy milk chocolate'
    },
    {
        name: 'Gummy Bears',
        category: 'Gummy',
        price: 1.99,
        quantity: 100,
        description: 'Colorful fruit-flavored gummy bears'
    },
    {
        name: 'Rainbow Lollipop',
        category: 'Hard Candy',
        price: 0.99,
        quantity: 75,
        description: 'Classic rainbow swirl lollipop'
    }
];

console.log('Starting insertions...');

const insertPromises = sweets.map(sweet => {
    return new Promise((resolve, reject) => {
        db.run(`INSERT INTO sweets (name, category, price, quantity, description, created_at, updated_at) 
                VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))`,
            [sweet.name, sweet.category, sweet.price, sweet.quantity, sweet.description],
            function(err) {
                if (err) {
                    console.error('Error inserting', sweet.name, ':', err.message);
                    reject(err);
                } else {
                    console.log('Successfully added:', sweet.name, '- Row ID:', this.lastID);
                    resolve(this.lastID);
                }
            }
        );
    });
});

Promise.all(insertPromises)
    .then(() => {
        console.log('All insertions completed');
        // Verify the data was inserted
        db.all("SELECT COUNT(*) as count FROM sweets", [], (err, rows) => {
            if (err) {
                console.error('Error counting:', err.message);
            } else {
                console.log('Total sweets now:', rows[0].count);
            }
            db.close();
        });
    })
    .catch(err => {
        console.error('Insertion failed:', err);
        db.close();
    });