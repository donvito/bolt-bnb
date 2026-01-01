import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the migration SQL
const migrationSQL = fs.readFileSync(
  path.join(__dirname, '../prisma/migrations/20240101000000_init/migration.sql'),
  'utf8'
);

// Create or open the database
const db = new Database(path.join(__dirname, '../prisma/dev.db'));

try {
  // Execute the migration
  db.exec(migrationSQL);
  console.log('✅ Database migration completed successfully!');
} catch (error) {
  console.error('❌ Migration failed:', error);
  process.exit(1);
} finally {
  db.close();
}
