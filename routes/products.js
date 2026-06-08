const express = require('express');
const pool = require('../config/db');
const router = express.Router();

const authenticateToken = require('../middleware/auth').authenticateToken;

router.use(authenticateToken);

router.post('/',async (req, res) => {
    const { name, price, description, rating, stock } = req.body;

    try {
        const [rows] = await pool.query('INSERT INTO products (name, price, description, rating, stock) VALUES (?, ?, ?, ?, ?)', [name, price, description, rating, stock]);
        if(rows.affectedRows === 0) {
            return res.status(400).json({ message: 'Failed to create product' });
        }
        // Here you would typically insert the new product into the database
        // For demonstration, we'll just return the product data
        res.status(201).json({ message: 'Product created successfully', product: { name, price, description, rating, stock } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
      res.send('Create a new product');
  
});

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM products');
        res.status(200).json({ products: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, price, description, rating, stock } = req.body;

    try {
        const [rows] = await pool.query('UPDATE products SET name = ?, price = ?, description = ?, rating = ?, stock = ? WHERE id = ?', [name, price, description, rating, stock, id]);
        if(rows.affectedRows === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }   
    res.send(`Update product with ID ${id}`);
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {       
        const [rows] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
        if(rows.affectedRows === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }   
    res.send(`Delete product with ID ${id}`);
});



module.exports = router;