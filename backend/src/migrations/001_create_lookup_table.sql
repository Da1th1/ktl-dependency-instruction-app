-- Migration: Create site lookup table
-- Description: Stores site information loaded from CSV tracker

CREATE TABLE IF NOT EXISTS site_lookup (
    id SERIAL PRIMARY KEY,
    site_id VARCHAR(100) UNIQUE NOT NULL,
    site_name VARCHAR(255) NOT NULL,
    address VARCHAR(500),
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    project_manager VARCHAR(255),
    project_number VARCHAR(100),
    contractor_name VARCHAR(255),
    contact_person VARCHAR(255),
    contact_phone VARCHAR(50),
    contact_email VARCHAR(255),
    additional_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on site_id for fast lookups
CREATE INDEX IF NOT EXISTS idx_site_lookup_site_id ON site_lookup(site_id);

-- Create index on site_name for search functionality
CREATE INDEX IF NOT EXISTS idx_site_lookup_site_name ON site_lookup(site_name);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_site_lookup_updated_at
    BEFORE UPDATE ON site_lookup
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

