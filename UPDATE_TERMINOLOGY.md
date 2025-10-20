# Terminology Update: Site ID → Project ID

## Changes Made

✅ **Frontend Components**
- Renamed `SiteIdLookup` → `ProjectIdLookup`
- Updated all UI text from "Site ID" to "Project ID"
- Updated placeholder text (SITE-001 → PROJ-001)
- Updated form field names (siteId → projectId)

✅ **Type Definitions**
- Changed FormData: `siteId` → `projectId`
- Renamed `SiteLookupStatus` → `ProjectLookupStatus`
- Updated API types: `SiteData` → `ProjectData`

✅ **API Client**
- New function: `lookupProject(projectId)`
- New endpoint: `/api/projects/:projectId`
- Added legacy aliases for backwards compatibility

✅ **Sample Data**
- CSV header: `site_id` → `project_id`
- CSV header: `site_name` → `project_name`
- Sample IDs: SITE-001 → PROJ-001 (through PROJ-005)

## Database Updates Needed

Run these SQL commands to update the database:

```sql
-- Update column names in site_lookup table
ALTER TABLE site_lookup RENAME COLUMN site_id TO project_id;
ALTER TABLE site_lookup RENAME COLUMN site_name TO project_name;

-- Update index names
DROP INDEX IF EXISTS idx_site_lookup_site_id;
DROP INDEX IF EXISTS idx_site_lookup_site_name;
CREATE INDEX idx_site_lookup_project_id ON site_lookup(project_id);
CREATE INDEX idx_site_lookup_project_name ON site_lookup(project_name);

-- Optionally rename the table itself
ALTER TABLE site_lookup RENAME TO project_lookup;

-- Update instructions table
ALTER TABLE instructions RENAME COLUMN site_id TO project_id;
DROP INDEX IF EXISTS idx_instructions_site_id;
CREATE INDEX idx_instructions_project_id ON instructions(project_id);

-- Clear old data and reload
TRUNCATE TABLE site_lookup RESTART IDENTITY CASCADE;
```

## Reload Sample Data

```bash
cd backend
node load-csv-simple.js
```

## Backend Routes to Update

Create new file: `backend/src/routes/projects.routes.ts` (copy from sites.routes.ts)

Update these files:
- `backend/src/services/site-lookup.service.ts` → Handle project_id column
- `backend/src/routes/sites.routes.ts` → Add alias or create projects.routes.ts  
- `backend/src/server.ts` → Mount `/api/projects` route

## Test IDs

Old: SITE-001, SITE-002, SITE-003, SITE-004, SITE-005  
New: **PROJ-001, PROJ-002, PROJ-003, PROJ-004, PROJ-005**

## Quick Update Script

```bash
# Update database
psql ktl_instructions << 'EOF'
ALTER TABLE site_lookup RENAME COLUMN site_id TO project_id;
ALTER TABLE site_lookup RENAME COLUMN site_name TO project_name;
DROP INDEX IF EXISTS idx_site_lookup_site_id;
CREATE INDEX idx_site_lookup_project_id ON site_lookup(project_id);
TRUNCATE TABLE site_lookup RESTART IDENTITY CASCADE;
EOF

# Reload data
cd backend && node load-csv-simple.js
```

## Status

✅ Frontend UI updated  
✅ Type definitions updated  
✅ API client updated  
✅ Sample CSV data updated  
⏳ Database schema (run SQL above)  
⏳ Backend routes (needs update)  
⏳ Backend services (needs update)

The frontend will show "Project ID" but the backend still expects the old schema. Run the database updates to complete the migration.

