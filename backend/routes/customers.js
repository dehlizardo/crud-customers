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


// create new customer
router.post('/', (req, res) => {
    const { name, email} = req.body;

    // Verifica se o e-mail já existe
    db.query('SELECT * FROM customers WHERE email = ?', [email], (selectErr, results) => {
        if (selectErr) {
            console.error('Erro ao verificar email:', selectErr);
            return res.status(500).json({ message: 'Erro no servidor ao verificar e-mail' });
        }

        if (results.length > 0) {
            // Email já existe
            return res.status(400).json({ message: 'Este email já está cadastrado.' });
        }

        db.query(
            'INSERT INTO customers (name, email) VALUES (?, ?, ?)',
            [name, email],
            (insertErr, result) => {
                if (insertErr) {
                    console.error('Erro ao inserir cliente:', insertErr);
                    return res.status(500).json({ message: 'Erro no servidor ao inserir cliente' });
                }

                res.status(201).json({ id: result.insertId });
            }
        );
    });
});

// Update
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    db.query(
        'UPDATE customers SET name = ?, email = ? WHERE id = ?',
        [name, email, id],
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
