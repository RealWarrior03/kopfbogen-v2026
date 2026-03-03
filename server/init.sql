-- Kopfbogen Dashboard - Database Initialization Script

-- IMPORTANT: Ensure this file is saved as UTF-8 (without BOM).
-- Force the client/connection charset to utf8mb4 so literal strings
-- (e.g. 'München') are interpreted correctly when this script runs.
SET NAMES utf8mb4;
SET character_set_client = 'utf8mb4';
SET character_set_connection = 'utf8mb4';
SET collation_connection = 'utf8mb4_unicode_ci';

-- Stammdaten2 Tabelle
CREATE TABLE IF NOT EXISTS Stammdaten2 (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userid VARCHAR(50),
  vorname VARCHAR(50),
  nachname VARCHAR(50),
  standort VARCHAR(50),
  strasse VARCHAR(50),
  plz VARCHAR(50),
  bankverbindung VARCHAR(50),
  beschreibung VARCHAR(50),
  titel VARCHAR(50),
  name VARCHAR(50),
  abteilung VARCHAR(100),
  funktion VARCHAR(100),
  funktion2 VARCHAR(130),
  telefon VARCHAR(50),
  fax VARCHAR(50),
  email VARCHAR(50),
  kurzzeichen VARCHAR(50),
  sprechzeiten VARCHAR(100),
  dokument VARCHAR(50),
  aktiv BIT DEFAULT 1,
  INDEX idx_nachname (nachname),
  INDEX idx_vorname (vorname),
  INDEX idx_userid (userid)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Bankverbindungen Tabelle
CREATE TABLE IF NOT EXISTS Bankverbindungen (
  id INT AUTO_INCREMENT PRIMARY KEY,
  B_Standort VARCHAR(50),
  B_Bezeichnung VARCHAR(50),
  B_Kontonummer VARCHAR(30),
  B_BLZ VARCHAR(30),
  B_SEPA VARCHAR(100),
  B_Institut VARCHAR(50),
  INDEX idx_standort (B_Standort)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Standorte Tabelle
CREATE TABLE IF NOT EXISTS Standorte (
  id INT AUTO_INCREMENT PRIMARY KEY,
  S_standort VARCHAR(50),
  S_name VARCHAR(50),
  S_strasse VARCHAR(50),
  S_PLZ INT,
  S_ort VARCHAR(50),
  INDEX idx_standort (S_standort)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Zuordnung Tabelle (M2M zwischen Stammdaten2 und Benutzer)
CREATE TABLE IF NOT EXISTS Zuordnung (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userid VARCHAR(50) NOT NULL,
  kopfbogen VARCHAR(50) NOT NULL,
  UNIQUE KEY unique_zuordnung (userid, kopfbogen),
  INDEX idx_userid (userid),
  INDEX idx_kopfbogen (kopfbogen)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Beispiel-Daten (optional - kann gelöscht werden)
INSERT INTO Stammdaten2 (userid, vorname, nachname, standort, telefon, email, aktiv) 
VALUES 
  ('user001', 'Max', 'Mustermann', 'Berlin', '+49 30 123456', 'max@example.com', 1),
  ('user002', 'Anna', 'Schmidt', 'München', '+49 89 654321', 'anna@example.com', 1)
ON DUPLICATE KEY UPDATE id=id;

INSERT INTO Bankverbindungen (B_Standort, B_Bezeichnung, B_BLZ)
VALUES 
  ('Berlin', 'Hauptbank', '12050000'),
  ('München', 'Filiale', '70050000')
ON DUPLICATE KEY UPDATE id=id;

INSERT INTO Standorte (S_standort, S_name, S_strasse, S_PLZ, S_ort)
VALUES 
  ('Berlin', 'Zentrale', 'Hauptstraße 1', 10115, 'Berlin'),
  ('München', 'Niederlassung', 'Marienplatz 8', 80331, 'München')
ON DUPLICATE KEY UPDATE id=id;
