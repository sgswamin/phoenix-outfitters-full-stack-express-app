const express = require('express');
const mysql = require('mysql');
const path = require('path');

const app = express();
const port = 3000;

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',          // set your MySQL password
    database: 'phoenix_outfitters'
});

db.connect(err => {
    if (err) {
        console.error('MySQL connection error:', err);
        process.exit(1);
    }
    console.log('Connected to MySQL');
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// JSON parser
app.use(express.json());

// Get products
app.get('/api/products', (req, res) => {
    db.query('SELECT RecNumber, ID, Name, Description, Cost FROM Products', (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(results);
    });
});

// Checkout endpoint
app.post('/api/checkout', (req, res) => {
    const { items } = req.body; // items = [{ ID, Cost, Quantity }, ...]

    if (!items || !items.length) {
        return res.status(400).json({ error: 'No items provided' });
    }

    const subtotal = items.reduce((sum, p) => sum + Number(p.Cost) * p.Quantity, 0);
    const tax = subtotal * 0.07;
    const shipping = subtotal * 0.01;
    const total = subtotal + tax + shipping;

    // Insert into Orders table
    db.query('INSERT INTO Orders (Total) VALUES (?)', [total], (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error inserting order' });

        const orderId = result.insertId;

        // Prepare OrderItems insert with quantity
        const orderItems = items.map(p => [orderId, p.ID, p.Quantity, p.Cost]);

        db.query(
            'INSERT INTO OrderItems (OrderID, ProductID, Quantity, Cost) VALUES ?',
            [orderItems],
            (err2) => {
                if (err2) return res.status(500).json({ error: 'Database error inserting order items' });

                res.json({
                    message: 'Order saved successfully!',
                    orderId,
                    total: total.toFixed(2)
                });
            }
        );
    });
});

// Fallback route for SPA
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});
