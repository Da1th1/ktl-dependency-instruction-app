/**
 * CSV Tracker Loader Script
 * Loads site information from CSV file into the lookup table
 */
import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';
import { pool, testConnection } from '../utils/db.js';
import dotenv from 'dotenv';

dotenv.config();

interface SiteRecord {
  site_id: string;
  site_name: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  project_manager?: string;
  project_number?: string;
  contractor_name?: string;
  contact_person?: string;
  contact_phone?: string;
  contact_email?: string;
  [key: string]: any; // Additional fields
}

async function loadTrackerCSV(csvPath: string) {
  console.log('Starting CSV tracker load...\n');

  // Test connection
  const connected = await testConnection();
  if (!connected) {
    console.error('Cannot proceed - database connection failed');
    process.exit(1);
  }

  const client = await pool.connect();

  try {
    // Read and parse CSV file
    console.log(`Reading CSV from: ${csvPath}`);
    const fileContent = readFileSync(csvPath, 'utf-8');
    
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }) as SiteRecord[];

    console.log(`Found ${records.length} records in CSV\n`);

    // Clear existing data
    console.log('Truncating site_lookup table...');
    await client.query('TRUNCATE TABLE site_lookup RESTART IDENTITY CASCADE');
    console.log('✓ Table truncated\n');

    // Insert records
    console.log('Inserting records...');
    let inserted = 0;
    let errors = 0;

    for (const record of records) {
      try {
        // Extract known columns
        const {
          site_id,
          site_name,
          address,
          city,
          state,
          zip_code,
          project_manager,
          project_number,
          contractor_name,
          contact_person,
          contact_phone,
          contact_email,
          ...additionalData
        } = record;

        // Validate required fields
        if (!site_id || !site_name) {
          console.warn(`Skipping record - missing site_id or site_name:`, record);
          errors++;
          continue;
        }

        // Insert into database
        await client.query(
          `INSERT INTO site_lookup (
            site_id, site_name, address, city, state, zip_code,
            project_manager, project_number, contractor_name,
            contact_person, contact_phone, contact_email, additional_data
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
          ON CONFLICT (site_id) DO UPDATE SET
            site_name = EXCLUDED.site_name,
            address = EXCLUDED.address,
            city = EXCLUDED.city,
            state = EXCLUDED.state,
            zip_code = EXCLUDED.zip_code,
            project_manager = EXCLUDED.project_manager,
            project_number = EXCLUDED.project_number,
            contractor_name = EXCLUDED.contractor_name,
            contact_person = EXCLUDED.contact_person,
            contact_phone = EXCLUDED.contact_phone,
            contact_email = EXCLUDED.contact_email,
            additional_data = EXCLUDED.additional_data,
            updated_at = CURRENT_TIMESTAMP`,
          [
            site_id,
            site_name,
            address || null,
            city || null,
            state || null,
            zip_code || null,
            project_manager || null,
            project_number || null,
            contractor_name || null,
            contact_person || null,
            contact_phone || null,
            contact_email || null,
            Object.keys(additionalData).length > 0 ? JSON.stringify(additionalData) : null,
          ]
        );

        inserted++;

        if (inserted % 100 === 0) {
          console.log(`  Inserted ${inserted} records...`);
        }
      } catch (error) {
        console.error(`Error inserting record ${record.site_id}:`, error);
        errors++;
      }
    }

    console.log(`\n✓ CSV load completed!`);
    console.log(`  Inserted: ${inserted}`);
    console.log(`  Errors: ${errors}`);
    console.log(`  Total: ${records.length}`);
  } catch (error) {
    console.error('CSV load error:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

// Get CSV path from environment or command line
const csvPath = process.argv[2] || process.env.TRACKER_CSV_PATH || './data/site-tracker.csv';

loadTrackerCSV(csvPath);

