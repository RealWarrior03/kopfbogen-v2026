export function validateKopfbogen(data, isUpdate = false) {
  const errors = [];

  // Grundlegende Feldvalidierung
  if (!isUpdate) {
    if (!data.nachname || data.nachname.trim() === '') {
      errors.push('Nachname ist erforderlich');
    }
  }

  // Email-Validierung wenn vorhanden
  if (data.email && data.email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errors.push('Ungültige E-Mail-Adresse');
    }
  }

  // Feldlängen prüfen
  const stringFields = {
    userid: 50,
    vorname: 50,
    nachname: 50,
    standort: 50,
    strasse: 50,
    plz: 50,
    bankverbindung: 50,
    beschreibung: 50,
    titel: 50,
    name: 50,
    abteilung: 100,
    funktion: 100,
    funktion2: 130,
    telefon: 50,
    fax: 50,
    email: 50,
    kurzzeichen: 50,
    sprechzeiten: 100,
    dokument: 50
  };

  for (const [field, maxLength] of Object.entries(stringFields)) {
    if (data[field] && data[field].length > maxLength) {
      errors.push(`${field} darf maximal ${maxLength} Zeichen lang sein`);
    }
  }

  // aktiv flag must be boolean if provided
  if (data.hasOwnProperty('aktiv') && typeof data.aktiv !== 'boolean') {
    errors.push('Feld aktiv muss true oder false sein');
  }

  return errors;
}

export function validateZuordnung(data) {
  const errors = [];

  if (!data.userid || data.userid.trim() === '') {
    errors.push('User ID ist erforderlich');
  }

  if (!data.kopfbogen || data.kopfbogen.trim() === '') {
    errors.push('Kopfbogen ist erforderlich');
  }

  return errors;
}
