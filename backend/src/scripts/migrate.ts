/**
 * Database migration script
 * Runs all SQL migration files in order
 */
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { pool, testConnection } from '../utils/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const migrations = [
  '001_create_lookup_table.sql',
  '002_create_instructions_table.sql',
];

async function runMigrations() {
  console.log('Starting database migrations...\n');

  // Test connection first
  const connected = await testConnection();
  if (!connected) {
    console.error('Cannot proceed with migrations - database connection failed');
    process.exit(1);
  }

  const client = await pool.connect();

  try {
    // Run migrations in order
    for (const migration of migrations) {
      console.log(`Running migration: ${migration}`);
      const migrationPath = join(__dirname, '../migrations', migration);
      const sql = readFileSync(migrationPath, 'utf-8');
      
      await client.query(sql);
      console.log(`✓ ${migration} completed successfully\n`);
    }

    console.log('All migrations completed successfully!');
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

runMigrations();

