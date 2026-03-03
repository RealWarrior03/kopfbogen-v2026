import express from 'express';
import { query } from '../utils/database.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const results = await query(`
      SELECT id, B_Standort, B_Bezeichnung, B_Kontonummer, B_BLZ, B_SEPA, B_Institut
      FROM Bankverbindungen
      ORDER BY B_Standort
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
      SELECT id, B_Standort, B_Bezeichnung, B_Kontonummer, B_BLZ, B_SEPA, B_Institut
      FROM Bankverbindungen
      WHERE id = ?
    `, [id]);

    if (results.length === 0) {
      return res.status(404).json({ error: 'Bankverbindung nicht gefunden' });
    }

    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const { B_Standort, B_Bezeichnung, B_Kontonummer, B_BLZ, B_SEPA, B_Institut } = req.body;
    const result = await query(`
      INSERT INTO Bankverbindungen (B_Standort, B_Bezeichnung, B_Kontonummer, B_BLZ, B_SEPA, B_Institut)
      VALUES (?, ?, ?, ?, ?, ?);
      SELECT SCOPE_IDENTITY() AS id
    `, [B_Standort || null, B_Bezeichnung || null, B_Kontonummer || null, B_BLZ || null, B_SEPA || null, B_Institut || null]);

    const lastId = result.length > 0 ? result[0].id : null;
    res.status(201).json({ id: lastId, message: 'Bankverbindung erstellt' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { B_Standort, B_Bezeichnung, B_Kontonummer, B_BLZ, B_SEPA, B_Institut } = req.body;
    await query(`
      UPDATE Bankverbindungen
      SET B_Standort = ?, B_Bezeichnung = ?, B_Kontonummer = ?, B_BLZ = ?, B_SEPA = ?, B_Institut = ?
      WHERE id = ?
    `, [B_Standort || null, B_Bezeichnung || null, B_Kontonummer || null, B_BLZ || null, B_SEPA || null, B_Institut || null, id]);

    res.json({ message: 'Bankverbindung aktualisiert' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await query(`DELETE FROM Bankverbindungen WHERE id = ?`, [id]);
    res.json({ message: 'Bankverbindung gelöscht' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

