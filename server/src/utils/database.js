import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const config = {
  server: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || 1433),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  authentication: {
    type: 'default'
  },
  options: {
    encrypt: true,
    trustServerCertificate: true,
    connectionTimeout: 15000,
    requestTimeout: 30000
  }
};

let pool = null;

export async function initializePool() {
  try {
    pool = new sql.ConnectionPool(config);
    await pool.connect();
    
    console.log('✅ Datenbankverbindung erfolgreich hergestellt');
    return pool;
  } catch (error) {
    console.error('❌ Fehler bei der Datenbankverbindung:', error);
    process.exit(1);
  }
}

export function getPool() {
  if (!pool) {
    throw new Error('Datenbankpool ist nicht initialisiert');
  }
  return pool;
}

export async function closePool() {
  if (pool) {
    await pool.close();
    console.log('Datenbankverbindung geschlossen');
  }
}

export async function query(queryString, params = []) {
  try {
    const request = pool.request();
    
    // Add named parameters: @param0, @param1, etc.
    params.forEach((value, index) => {
      request.input(`param${index}`, value);
    });
    
    // Replace ? with @param0, @param1, etc. in query string
    let parameterizedQuery = queryString;
    params.forEach((_, index) => {
      parameterizedQuery = parameterizedQuery.replace('?', `@param${index}`);
    });
    
    const result = await request.query(parameterizedQuery);
    return result.recordset || [];
  } catch (error) {
    console.error('Datenbankfehler:', error);
    throw error;
  }
}
