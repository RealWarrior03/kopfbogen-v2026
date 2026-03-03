import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializePool, closePool } from './utils/database.js';
import kopfbogenRoutes from './routes/kopfbogen.js';
import bankverbindungRoutes from './routes/bankverbindung.js';
import standortRoutes from './routes/standort.js';
import zuordnungRoutes from './routes/zuordnung.js';

dotenv.config();

const app = express();
const PORT = process.env.SERVER_PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/kopfbogen', kopfbogenRoutes);
app.use('/api/bankverbindung', bankverbindungRoutes);
app.use('/api/standort', standortRoutes);
app.use('/api/zuordnung', zuordnungRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server läuft', timestamp: new Date().toISOString() });
});

// Fehlerbehandlung
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Ein Fehler ist aufgetreten'
  });
});

// Server starten
async function startServer() {
  try {
    await initializePool();
    app.listen(PORT, () => {
      console.log(`🚀 Server läuft auf http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Fehler beim Starten des Servers:', error);
    process.exit(1);
  }
}

// Graceful Shutdown
process.on('SIGINT', async () => {
  console.log('\nServer wird heruntergefahren...');
  await closePool();
  process.exit(0);
});

startServer();
