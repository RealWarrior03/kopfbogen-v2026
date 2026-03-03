# Kopfbogen Dashboard

Ein modernes Dashboard zum Verwalten von Kopfbogendaten in einer SQL-Datenbank mit Vue 3 Frontend und Node.js/Express Backend.

## Features

- **Kopfbogen-Verwaltung**: Erstellen, Bearbeiten und Löschen von Kopfbogendaten
- **Zuordnungsverwaltung**: Zuordnen von Kopfbögen zu Benutzern
- **Formularvalidierung**: Grundlegende Validierung von Eingabedaten
- **Responsive Design**: Bootstrap 5 basiertes UI
- **Docker-Support**: Vollständiges Docker-Setup mit docker-compose

## Projektstruktur

```
.
├── server/                 # Node.js/Express Backend
│   ├── src/
│   │   ├── controllers/   # Business Logic
│   │   ├── routes/        # API Endpoints
│   │   ├── utils/         # Datenbank und Validierung
│   │   └── index.js       # Server Entry Point
│   ├── package.json
│   └── Dockerfile
├── client/                # Vue 3 Frontend
│   ├── src/
│   │   ├── components/   # Vue Komponenten
│   │   ├── services/     # API Services
│   │   └── main.js       # App Entry Point
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml    # Docker Orchestrierung
└── README.md
```

## Voraussetzungen

- Docker und Docker Compose
- Oder: Node.js 18+, npm, SQL Server

## Setup

### Mit Docker (Empfohlen)

1. `.env.example` in `.env` kopieren und anpassen:
```bash
cp .env.example .env
```

2. Container starten:
```bash
docker-compose up -d
```

3. Anwendung öffnen: http://localhost:5173 bzw. http://ip:5173

### Lokal (ohne Docker)

Du brauchst eine lokale **MySQL 8.0+** Installation.

#### Backend starten:
```bash
cd server
cp .env.example .env
# .env mit lokalen MySQL-Daten anpassen (DB_HOST=localhost, DB_USER=root, etc.)
npm install
npm run dev
```

#### Frontend starten (neues Terminal):
```bash
cd client
npm install
npm run dev
```

## Datenbank-Setup

Die SQL-Datenbank muss folgende Tabellen enthalten:
### Stammdaten2
### Bankverbindungen
### Standorte
### Zuordnung


## API Endpoints

### Kopfbogen
- `GET /api/kopfbogen` - Alle Kopfbögen abrufen
- `GET /api/kopfbogen/:id` - Kopfbogen abrufen
- `POST /api/kopfbogen` - Neuen Kopfbogen erstellen
- `PUT /api/kopfbogen/:id` - Kopfbogen aktualisieren
- `DELETE /api/kopfbogen/:id` - Kopfbogen löschen

### Zuordnung
- `GET /api/zuordnung` - Alle Zuordnungen
- `GET /api/zuordnung/user/:userid` - Zuordnungen eines Users
- `POST /api/zuordnung` - Neue Zuordnung
- `DELETE /api/zuordnung/:id` - Zuordnung löschen

### Bankverbindung & Standort
- `GET /api/bankverbindung` - Alle Bankverbindungen
- `GET /api/standort` - Alle Standorte

## Validierung

Das System validiert:
- Erforderliche Felder (z.B. Nachname)
- E-Mail-Format
- Feldlängen gemäß Datenbankschema
- Duplikat-Prüfung bei Zuordnungen

## Umgebungsvariablen

```
DB_HOST=                # Datenbankhost (db für Docker, localhost für lokal)
DB_PORT=                # MySQL Port (Standard 3306)
DB_USER=                # Datenbank Root-User
DB_PASSWORD=            # Datenbankkennwort
DB_NAME=                # Datenbankname
SERVER_PORT=            # Backend Port
NODE_ENV=               # Umgebung
```

## Entwicklung

### Server im Watch-Modus:
```bash
cd server
npm run dev
```

### Frontend mit Hot Reload:
```bash
cd client
npm run dev
```

## Produktion

Frontend bauen:
```bash
cd client
npm run build
```

Die statischen Dateien befinden sich dann in `client/dist/`

## Lizenz

Intern
