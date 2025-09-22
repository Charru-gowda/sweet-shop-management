const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./sweetshop.db');

const sweets = [
    // Chocolate Category
    {
        name: 'Dark Chocolate Bar',
        category: 'Chocolate',
        price: 3.49,
        quantity: 40,
        description: '70% dark chocolate for chocolate lovers'
    },
    {
        name: 'White Chocolate Truffles',
        category: 'Chocolate',
        price: 5.99,
        quantity: 25,
        description: 'Luxurious white chocolate truffles'
    },
    {
        name: 'Chocolate Fudge',
        category: 'Chocolate',
        price: 4.25,
        quantity: 30,
        description: 'Smooth and creamy chocolate fudge'
    },
    {
        name: 'Milk Chocolate Hearts',
        category: 'Chocolate',
        price: 6.50,
        quantity: 35,
        description: 'Heart-shaped milk chocolate pieces'
    },

    // Gummy Category
    {
        name: 'Gummy Worms',
        category: 'Gummy',
        price: 2.25,
        quantity: 80,
        description: 'Sour gummy worms in assorted flavors'
    },
    {
        name: 'Fruit Gummy Rings',
        category: 'Gummy',
        price: 2.50,
        quantity: 60,
        description: 'Ring-shaped fruit gummies'
    },
    {
        name: 'Gummy Fish',
        category: 'Gummy',
        price: 2.75,
        quantity: 45,
        description: 'Swedish fish-style gummy candy'
    },
    {
        name: 'Cola Gummies',
        category: 'Gummy',
        price: 2.99,
        quantity: 55,
        description: 'Cola-flavored gummy bottles'
    },

    // Hard Candy Category
    {
        name: 'Peppermint Candy Canes',
        category: 'Hard Candy',
        price: 1.50,
        quantity: 120,
        description: 'Traditional red and white candy canes'
    },
    {
        name: 'Butterscotch Drops',
        category: 'Hard Candy',
        price: 3.25,
        quantity: 65,
        description: 'Classic butterscotch hard candies'
    },
    {
        name: 'Fruit Hard Candies',
        category: 'Hard Candy',
        price: 2.99,
        quantity: 90,
        description: 'Mixed fruit flavored hard candies'
    },
    {
        name: 'Cinnamon Discs',
        category: 'Hard Candy',
        price: 2.75,
        quantity: 70,
        description: 'Spicy cinnamon hard candy discs'
    },

    // Lollipops Category
    {
        name: 'Cherry Lollipop',
        category: 'Lollipops',
        price: 0.75,
        quantity: 100,
        description: 'Sweet cherry flavored lollipop'
    },
    {
        name: 'Chocolate Lollipop',
        category: 'Lollipops',
        price: 1.25,
        quantity: 50,
        description: 'Rich chocolate lollipop on a stick'
    },
    {
        name: 'Giant Swirl Lollipop',
        category: 'Lollipops',
        price: 3.99,
        quantity: 20,
        description: 'Extra large colorful swirl lollipop'
    },

    // Marshmallow Category
    {
        name: 'Mini Marshmallows',
        category: 'Marshmallow',
        price: 2.50,
        quantity: 80,
        description: 'Fluffy mini marshmallows'
    },
    {
        name: 'Chocolate Covered Marshmallows',
        category: 'Marshmallow',
        price: 4.75,
        quantity: 35,
        description: 'Marshmallows dipped in chocolate'
    },
    {
        name: 'Strawberry Marshmallows',
        category: 'Marshmallow',
        price: 3.25,
        quantity: 40,
        description: 'Pink strawberry flavored marshmallows'
    },

    // Caramel Category
    {
        name: 'Sea Salt Caramels',
        category: 'Caramel',
        price: 5.50,
        quantity: 30,
        description: 'Gourmet sea salt caramel squares'
    },
    {
        name: 'Soft Caramel Chews',
        category: 'Caramel',
        price: 3.75,
        quantity: 50,
        description: 'Chewy caramel candies'
    },
    {
        name: 'Caramel Corn',
        category: 'Caramel',
        price: 4.25,
        quantity: 25,
        description: 'Crunchy caramel-coated popcorn'
    },

    // Toffee Category
    {
        name: 'English Toffee',
        category: 'Toffee',
        price: 6.25,
        quantity: 25,
        description: 'Traditional English butter toffee'
    },
    {
        name: 'Chocolate Almond Toffee',
        category: 'Toffee',
        price: 7.50,
        quantity: 20,
        description: 'Toffee with almonds and chocolate coating'
    },

    // Mints Category
    {
        name: 'Peppermint Patties',
        category: 'Mints',
        price: 3.99,
        quantity: 40,
        description: 'Dark chocolate covered peppermint patties'
    },
    {
        name: 'Mint Humbugs',
        category: 'Mints',
        price: 2.75,
        quantity: 60,
        description: 'Traditional striped mint humbugs'
    },
    {
        name: 'After Dinner Mints',
        category: 'Mints',
        price: 4.50,
        quantity: 35,
        description: 'Chocolate covered mints'
    },

    // Sour Candy Category
    {
        name: 'Sour Patch Kids',
        category: 'Sour Candy',
        price: 2.99,
        quantity: 70,
        description: 'Sour then sweet chewy candies'
    },
    {
        name: 'Sour Belts',
        category: 'Sour Candy',
        price: 3.25,
        quantity: 55,
        description: 'Long sour candy belts'
    },
    {
        name: 'Warhead Extreme Sour',
        category: 'Sour Candy',
        price: 1.99,
        quantity: 85,
        description: 'Extremely sour hard candies'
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