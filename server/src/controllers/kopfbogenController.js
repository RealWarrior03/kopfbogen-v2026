import { getPool, query } from '../utils/database.js';
import { validateKopfbogen } from '../utils/validation.js';

export async function getAllKopfbogen(req, res) {
  try {
    const results = await query(`
      SELECT id, userid, vorname, name AS nachname, Standort AS standort, Strasse AS strasse, PLZ AS plz, 
             Bankverbindung AS bankverbindung, Beschreibung AS beschreibung, titel, 
             abteilung, funktion, funktion2, telefon, fax, email, 
             kurzzeichen, sprechzeiten, dokument, aktiv
      FROM Stammdaten2
      ORDER BY name, vorname
    `);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getKopfbogenById(req, res) {
  try {
    const { id } = req.params;
    const results = await query(`
      SELECT id, userid, vorname, name AS nachname, Standort AS standort, Strasse AS strasse, PLZ AS plz, 
             Bankverbindung AS bankverbindung, Beschreibung AS beschreibung, titel, 
             abteilung, funktion, funktion2, telefon, fax, email, 
             kurzzeichen, sprechzeiten, dokument, aktiv
      FROM Stammdaten2
      WHERE id = ?
    `, [id]);

    if (results.length === 0) {
      return res.status(404).json({ error: 'Kopfbogen nicht gefunden' });
    }

    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createKopfbogen(req, res) {
  try {
    const errors = validateKopfbogen(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const {
      userid, vorname, nachname, Standort, Strasse, PLZ,
      Bankverbindung, Beschreibung, titel, abteilung,
      funktion, funktion2, telefon, fax, email, kurzzeichen,
      sprechzeiten, dokument
      , aktiv
    } = req.body;

    const result = await query(`
      INSERT INTO Stammdaten2 (
        userid, vorname, name, Standort, Strasse, PLZ,
        Bankverbindung, Beschreibung, titel, abteilung,
        funktion, funktion2, telefon, fax, email, kurzzeichen,
        sprechzeiten, dokument, aktiv
      )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
      SELECT SCOPE_IDENTITY() AS id
    `, [
      userid || null, vorname || null, nachname || null, Standort || null,
      Strasse || null, PLZ || '', Bankverbindung || null, Beschreibung || null,
      titel || null, abteilung || null, funktion || null,
      funktion2 || null, telefon || null, fax || null, email || null,
      kurzzeichen || null, sprechzeiten || null, dokument || '',
      // default aktiv to true (1) if not provided, otherwise convert boolean
      aktiv !== undefined ? (aktiv ? 1 : 0) : 1
    ]);

    const lastId = result.length > 0 ? result[0].id : null;
    res.status(201).json({
      id: lastId,
      message: 'Kopfbogen erfolgreich erstellt'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateKopfbogen(req, res) {
  try {
    const { id } = req.params;
    const errors = validateKopfbogen(req.body, true);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const {
      userid, vorname, nachname, Standort, Strasse, PLZ,
      Bankverbindung, Beschreibung, titel, abteilung,
      funktion, funktion2, telefon, fax, email, kurzzeichen,
      sprechzeiten, dokument
      , aktiv
    } = req.body;

    await query(`
      UPDATE Stammdaten2
      SET userid = ?, vorname = ?, name = ?, Standort = ?,
          Strasse = ?, PLZ = ?, Bankverbindung = ?, Beschreibung = ?,
          titel = ?, abteilung = ?, funktion = ?,
          funktion2 = ?, telefon = ?, fax = ?, email = ?,
          kurzzeichen = ?, sprechzeiten = ?, dokument = ?
          , aktiv = ?
      WHERE id = ?
    `, [
      userid || null, vorname || null, nachname || null, Standort || null,
      Strasse || null, PLZ || '', Bankverbindung || null, Beschreibung || null,
      titel || null, abteilung || null, funktion || null,
      funktion2 || null, telefon || null, fax || null, email || null,
      kurzzeichen || null, sprechzeiten || null, dokument || '',
      // include aktiv flag on updates (default keep existing if undefined)
      aktiv !== undefined ? (aktiv ? 1 : 0) : 0,
      id
    ]);

    res.json({ message: 'Kopfbogen erfolgreich aktualisiert' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteKopfbogen(req, res) {
  try {
    const { id } = req.params;
    await query(`
      UPDATE Stammdaten2
      SET aktiv = 0
      WHERE id = ?
    `, [id]);

    res.json({ message: 'Kopfbogen erfolgreich gelöscht' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
