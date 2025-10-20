# 📊 SharePoint Data Import - Quick Guide

## Your Data Source

**SharePoint URL**:  
https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0

This Excel file contains all your KTL project information.

---

## 🚀 3-Minute Import Process

### 1. Export SharePoint to CSV (1 minute)

**In your browser:**
1. Open the SharePoint link above
2. Sign in to KTL SharePoint
3. Click the Excel file to open
4. Click **File** → **Save As** → **Download a Copy**
5. Open the downloaded file in Excel
6. Click **File** → **Save As** → Format: **CSV UTF-8 (Comma delimited)**
7. Save as `site-tracker.csv`

### 2. Copy to Project (30 seconds)

```bash
# Replace the sample data with your real data
cp ~/Downloads/site-tracker.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv
```

### 3. Import to Database (30 seconds)

```bash
cd /Users/davidmassey/ktl-dependency-instruction-app/backend
node load-csv-simple.js
```

**You should see:**
```
Reading CSV from: ../data/site-tracker.csv
Found 150 records  (or your actual count)
Truncating table...
Inserting records...
✓ Successfully loaded 150 records
```

---

## ✅ Verify Import

```bash
# Check how many projects loaded
psql ktl_instructions -c "SELECT COUNT(*) FROM site_lookup;"

# View first 5 projects
psql ktl_instructions -c "SELECT project_id, project_name, additional_data->>'site_type' as site_type FROM site_lookup LIMIT 5;"
```

---

## 🧪 Test in the App

1. **Open**: http://localhost:5173
2. **Enter** one of YOUR actual Project IDs
3. **Click** "Lookup"
4. **Verify** all 7 fields auto-fill:
   - KTL Project Name ✓
   - Sharepoint Folder ✓
   - Site Type ✓
   - Site Address ✓
   - Site Post Code ✓
   - Eastings ✓
   - Northings ✓

---

## 📋 Required SharePoint Columns

Your Excel file MUST have these column headers:

**Essential:**
- `project_id` (or `Project ID`)
- `project_name` (or `Project Name` or `KTL Project Name`)

**Recommended:**
- `sharepoint_folder` (or `Sharepoint Folder`)
- `site_type` (or `Site Type`)
- `site_address` (or `Address`)
- `site_postcode` (or `Post Code`)
- `eastings` (or `Eastings`)
- `northings` (or `Northings`)

**Optional:**
- `project_manager`
- `contractor_name`
- `contact_person`
- `contact_phone`
- `contact_email`

---

## ⚠️ Common Issues

### "Missing project_id or project_name"
- Check your SharePoint file has these columns
- Column names might be slightly different - adjust in load-csv-simple.js

### "0 records loaded"
- CSV might be empty or formatted incorrectly
- Open CSV in text editor to check format
- Ensure it's comma-delimited, not tab or semicolon

### "Column not found"
- Your SharePoint columns might have different names
- Edit `backend/load-csv-simple.js` to map your column names

---

## 🔄 Re-Import (When SharePoint Updates)

Whenever you update the SharePoint file:

```bash
# Quick refresh
cd /Users/davidmassey/ktl-dependency-instruction-app
cp ~/Downloads/site-tracker.csv data/site-tracker.csv
cd backend && node load-csv-simple.js
```

Projects are immediately available for lookup after import!

---

## 🎯 Current Status

✅ System configured to use SharePoint as data source  
✅ Import script ready  
✅ Sample data with correct structure loaded  
✅ All 7 new fields supported  

**Next**: Export your actual SharePoint data and import it to replace the sample projects!

---

**Questions?** See [DATA_SOURCE.md](./DATA_SOURCE.md) for detailed documentation.

