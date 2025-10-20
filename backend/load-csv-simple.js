import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'ktl_instructions',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
});

async function loadCSV() {
  try {
    const csvPath = process.argv[2] || '../data/site-tracker.csv';
    console.log(`Reading CSV from: ${csvPath}`);
    
    const fileContent = readFileSync(csvPath, 'utf-8');
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });

    console.log(`Found ${records.length} records`);
    console.log('Truncating table...');
    
    await pool.query('TRUNCATE TABLE site_lookup RESTART IDENTITY CASCADE');
    
    console.log('Inserting records...');
    let inserted = 0;

    for (const record of records) {
      // Map SharePoint column names to our fields
      // Note: Some column names have line breaks in them
      const project_id = record['Project \nID \n'] || record['Project  ID  '] || record['Internal ID'] || record['project_id'];
      const project_name = record['KTL Project Name'] || record['Project'] || record['project_name'];
      const sharepoint_folder = record['Sharepoint Folder'] || record['sharepoint_folder'];
      const site_type = record['Site  Scope'] || record['site_type'];
      const site_address = record['Site Address'] || record['address'] || record['site_address'];
      const site_postcode = record['Site Postcode'] || record['site_postcode'];
      const eastings = record['Eastings'] || record['eastings'];
      const northings = record['Northings'] || record['northings'];
      const project_manager = record['Project Manager'] || record['project_manager'];
      const project_number = record['Internal ID'] || record['project_number'];
      const contractor_name = record['Contractor'] || record['contractor_name'];
      const contact_person = record['Contact Person'] || record['contact_person'];
      const contact_phone = record['Contact Phone'] || record['contact_phone'];
      const contact_email = record['Contact Email'] || record['contact_email'];
      // Legacy fields
      const address = site_address;
      const city = record['City'] || record['city'];
      const state = record['State'] || record['state'];
      const zip_code = site_postcode;

      if (!project_id || !project_name) {
        // console.warn(`Skipping record - missing project_id or project_name`);
        continue;
      }

      await pool.query(
        `INSERT INTO site_lookup (
          project_id, project_name, address, city, state, zip_code,
          project_manager, project_number, contractor_name,
          contact_person, contact_phone, contact_email,
          additional_data
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
        [
          project_id,
          project_name,
          site_address || address || null,
          city || null,
          state || null,
          site_postcode || zip_code || null,
          project_manager || null,
          project_number || null,
          contractor_name || null,
          contact_person || null,
          contact_phone || null,
          contact_email || null,
          JSON.stringify({
            sharepoint_folder: sharepoint_folder || null,
            site_type: site_type || null,
            eastings: eastings || null,
            northings: northings || null,
          }),
        ]
      );

      inserted++;
    }

    console.log(`✓ Successfully loaded ${inserted} records`);
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Error loading CSV:', error);
    process.exit(1);
  }
}

loadCSV();

