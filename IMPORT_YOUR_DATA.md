# 📥 Import Your Real SharePoint Projects

## Current Situation

You searched for: **`73527_11`**  
This project ID is **NOT in the database yet** ❌

### What's Currently in the Database (Test Data Only):
```
PROJ-001 - M25 Junction 15 Upgrade
PROJ-002 - HS2 Birmingham Station
PROJ-003 - Thames Crossing Development
PROJ-004 - Heathrow Terminal 6
PROJ-005 - Manchester Tram Extension
```

Your real project `73527_11` is in your SharePoint file but hasn't been imported yet!

---

## 🚀 Import Your Real Projects (3 Steps)

### Step 1: Export SharePoint File

1. **Open** your SharePoint file:  
   https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0

2. **Sign in** with your KTL account

3. **Export to CSV**:
   - Click "File" → "Save As" → "Download a Copy"
   - Open in Excel
   - "File" → "Save As" → Format: "CSV UTF-8 (Comma delimited)"
   - Save as `site-tracker.csv`

### Step 2: Replace Sample Data

```bash
# Copy your exported file to the data folder
cp ~/Downloads/site-tracker.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv
```

### Step 3: Import into Database

```bash
cd /Users/davidmassey/ktl-dependency-instruction-app/backend
node load-csv-simple.js
```

**You'll see:**
```
Reading CSV from: ../data/site-tracker.csv
Found 150 records  (or however many you have)
Truncating table...
Inserting records...
✓ Successfully loaded 150 records
```

---

## ✅ Then Test Your Project

After importing:

1. **Refresh** the browser at http://localhost:5173
2. **Enter** `73527_11` in Project ID field
3. **Click** "Lookup"
4. **All fields auto-fill** with your real project data! ✓

---

## 📋 SharePoint File Requirements

Your Excel file should have these columns:

**Required:**
- `project_id` (or similar) - Contains IDs like `73527_11`
- `project_name` - Project name

**Recommended for full auto-populate:**
- `sharepoint_folder` - SharePoint folder path
- `site_type` - Type of site
- `site_address` - Physical address  
- `site_postcode` - Post code
- `eastings` - Coordinate
- `northings` - Coordinate

**If your column names are different**, I can help you adjust the import script!

---

## 🔍 Quick Check - What Projects Do You Have?

After you export from SharePoint, check what Project IDs you have:

```bash
# View the CSV
head -20 data/site-tracker.csv

# Or in Excel, look at the first column
```

Does it show IDs like `73527_11`? If yes, perfect - that's the format we need!

---

## ⚡ Quick Import Commands

```bash
# 1. Navigate to project
cd /Users/davidmassey/ktl-dependency-instruction-app

# 2. Copy your CSV (adjust path as needed)
cp ~/Downloads/your-sharepoint-export.csv data/site-tracker.csv

# 3. Import
cd backend && node load-csv-simple.js

# 4. Verify
psql ktl_instructions -c "SELECT COUNT(*) FROM site_lookup;"
psql ktl_instructions -c "SELECT project_id, project_name FROM site_lookup WHERE project_id = '73527_11';"
```

---

## 🎯 What Happens After Import

✅ Your Project ID `73527_11` will be available  
✅ Plus ALL other projects from SharePoint  
✅ Lookup works instantly  
✅ All 7 fields auto-populate  
✅ Test data (PROJ-001, etc.) gets replaced  

---

## 💡 Can't Access SharePoint Right Now?

**For Testing**, you can manually add just that one project:

```bash
psql ktl_instructions << 'EOF'
INSERT INTO site_lookup (
  project_id, project_name, address, zip_code, additional_data
) VALUES (
  '73527_11',
  'Your Project Name Here',
  'Project Address',
  'Postcode',
  '{"site_type": "Highway", "sharepoint_folder": "/path", "eastings": "123456", "northings": "654321"}'::jsonb
);
EOF
```

Then test with `73527_11` in the lookup!

---

## 🚀 Ready to Import?

Once you:
1. Export SharePoint → CSV
2. Copy to `data/site-tracker.csv`
3. Run `node load-csv-simple.js`

Then `73527_11` and all your other projects will be available for lookup!

**Need help with the export or import? Let me know!**

