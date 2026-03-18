import express from 'express';
import pool from '../db.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// GET all products (Public)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching products' });
  }
});

// POST new product (Protected)
router.post('/', authMiddleware, async (req, res) => {
  const { name, category, price, image, description, discount } = req.body;
  
  if (!name || !category || !price) {
    return res.status(400).json({ message: 'Name, category, and price are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO products (name, category, price, image, description, discount) VALUES (?, ?, ?, ?, ?, ?)',
      [name, category, price, image || '', description || '', discount || 0]
    );
    res.status(201).json({ id: result.insertId, message: 'Product created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating product' });
  }
});

// PUT update product (Protected)
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { name, category, price, image, description, discount } = req.body;

  try {
    const [result] = await pool.query(
      'UPDATE products SET name = ?, category = ?, price = ?, image = ?, description = ?, discount = ? WHERE id = ?',
      [name, category, price, image, description, discount, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating product' });
  }
});

// DELETE remove product (Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error deleting product' });
  }
});

export default router;
