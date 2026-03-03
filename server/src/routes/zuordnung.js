import express from 'express';
import { query } from '../utils/database.js';
import { validateZuordnung } from '../utils/validation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const results = await query(`
      SELECT id, userid, kopfbogen
      FROM Zuordung
      ORDER BY userid, kopfbogen
    `);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/user/:userid', async (req, res) => {
  try {
    const { userid } = req.params;
    const results = await query(`
      SELECT id, userid, kopfbogen
      FROM Zuordung
      WHERE userid = ?
      ORDER BY kopfbogen
    `, [userid]);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const errors = validateZuordnung(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const { userid, kopfbogen } = req.body;

    // Duplikat-Prüfung
    const checkResult = await query(`
      SELECT id FROM Zuordung
      WHERE userid = ? AND kopfbogen = ?
    `, [userid, kopfbogen]);

    if (checkResult.length > 0) {
      return res.status(400).json({ error: 'Diese Zuordnung existiert bereits' });
    }

    const result = await query(`
      INSERT INTO Zuordung (userid, kopfbogen)
      VALUES (?, ?);
      SELECT SCOPE_IDENTITY() AS id
    `, [userid, kopfbogen]);

    const lastId = result.length > 0 ? result[0].id : null;
    res.status(201).json({
      id: lastId,
      message: 'Zuordnung erfolgreich erstellt'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await query(`
      DELETE FROM Zuordung WHERE id = ?
    `, [id]);

    res.json({ message: 'Zuordnung erfolgreich gelöscht' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
