import express from 'express';
import { query } from '../utils/database.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const results = await query(`
      SELECT id, S_standort, S_name, S_strasse, S_PLZ, S_ort
      FROM Standorte
      ORDER BY S_standort
    `);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const results = await query(`
      SELECT id, S_standort, S_name, S_strasse, S_PLZ, S_ort
      FROM Standorte
      WHERE id = ?
    `, [id]);

    if (results.length === 0) {
      return res.status(404).json({ error: 'Standort nicht gefunden' });
    }

    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const { S_standort, S_name, S_strasse, S_PLZ, S_ort } = req.body;
    const result = await query(`
      INSERT INTO Standorte (S_standort, S_name, S_strasse, S_PLZ, S_ort)
      VALUES (?, ?, ?, ?, ?);
      SELECT SCOPE_IDENTITY() AS id
    `, [S_standort || null, S_name || null, S_strasse || null, S_PLZ || null, S_ort || null]);
    const lastId = result.length > 0 ? result[0].id : null;
    res.status(201).json({ id: lastId, message: 'Standort erstellt' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { S_standort, S_name, S_strasse, S_PLZ, S_ort } = req.body;
    await query(`
      UPDATE Standorte
      SET S_standort = ?, S_name = ?, S_strasse = ?, S_PLZ = ?, S_ort = ?
      WHERE id = ?
    `, [S_standort || null, S_name || null, S_strasse || null, S_PLZ || null, S_ort || null, id]);
    res.json({ message: 'Standort aktualisiert' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await query(`DELETE FROM Standorte WHERE id = ?`, [id]);
    res.json({ message: 'Standort gelöscht' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
