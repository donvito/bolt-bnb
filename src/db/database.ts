import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'properties.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
export function initializeDatabase() {
  // Hosts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS hosts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      is_superhost INTEGER DEFAULT 0,
      hosting_since TEXT,
      avatar TEXT
    )
  `);

  // Properties table
  db.exec(`
    CREATE TABLE IF NOT EXISTS properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      location TEXT NOT NULL,
      title TEXT NOT NULL,
      price REAL NOT NULL,
      rating REAL,
      dates TEXT,
      guests INTEGER,
      bedrooms INTEGER,
      beds INTEGER,
      bathrooms REAL,
      reviews INTEGER DEFAULT 0,
      host_id INTEGER,
      FOREIGN KEY (host_id) REFERENCES hosts(id)
    )
  `);

  // Property images table
  db.exec(`
    CREATE TABLE IF NOT EXISTS property_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      is_primary INTEGER DEFAULT 0,
      display_order INTEGER DEFAULT 0,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
    )
  `);

  console.log('Database initialized successfully');
}

export default db;
