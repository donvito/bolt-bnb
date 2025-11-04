import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'bolt.db');
export const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

export function initializeDatabase() {
  // Create hosts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS hosts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      avatar TEXT NOT NULL,
      is_superhost INTEGER DEFAULT 1,
      hosting_since TEXT NOT NULL
    )
  `);

  // Create properties table
  db.exec(`
    CREATE TABLE IF NOT EXISTS properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      host_id INTEGER NOT NULL,
      location TEXT NOT NULL,
      title TEXT NOT NULL,
      price REAL NOT NULL,
      rating REAL NOT NULL,
      dates TEXT NOT NULL,
      guests INTEGER NOT NULL,
      bedrooms INTEGER NOT NULL,
      beds INTEGER NOT NULL,
      bathrooms REAL NOT NULL,
      reviews INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      FOREIGN KEY (host_id) REFERENCES hosts(id)
    )
  `);

  // Create images table
  db.exec(`
    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      url TEXT NOT NULL,
      position INTEGER NOT NULL,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
    )
  `);

  // Create reservations table
  db.exec(`
    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER NOT NULL,
      guest_email TEXT,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      guests INTEGER NOT NULL,
      total_price REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (property_id) REFERENCES properties(id)
    )
  `);

  // Create favorites table
  db.exec(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      property_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
      UNIQUE(user_id, property_id)
    )
  `);

  console.log('Database tables initialized successfully');
}

export function closeDatabase() {
  db.close();
}
