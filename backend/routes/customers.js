const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all customers
router.get('/', (req, res) => {
    db.query('SELECT * FROM customers', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Get customer by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM customers WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results[0]);
    });
});

// Create new customer
router.post('/', (req, res) => {
    const { name, email, password } = req.body;
    db.query(
        'INSERT INTO customers (name, email, password) VALUES (?, ?, ?)',
        [name, email, password],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.status(201).json({ id: result.insertId });
        }
    );
});

// Update
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;
    db.query(
        'UPDATE customers SET name = ?, email = ?, password = ? WHERE id = ?',
        [name, email, password, id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.sendStatus(200);
        }
    );
});

// Delete
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM customers WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json(err);
        res.sendStatus(200);
    });
});

module.exports = router;
