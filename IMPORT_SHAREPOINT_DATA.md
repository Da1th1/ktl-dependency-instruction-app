# 📥 Import SharePoint Project Data

## Master Data Source

**SharePoint Excel File**:  
https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0

This file contains the master list of all KTL projects that will be available in the Project ID lookup.

---

## 🚀 Quick Import (3 Steps)

### Step 1: Export SharePoint File to CSV

1. Click the SharePoint link above (requires KTL login)
2. In Excel Online or Desktop:
   - Click **File** → **Save As** → **Download a Copy**
   - OR Click **File** → **Export** → **Change File Type** → **CSV UTF-8**
3. Save the file as `site-tracker.csv`

### Step 2: Replace the Sample Data

```bash
# Move your exported CSV to the data folder
mv ~/Downloads/site-tracker.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv

# Or if you saved it elsewhere:
cp /path/to/your/exported-file.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv
```

### Step 3: Load into Database

```bash
cd /Users/davidmassey/ktl-dependency-instruction-app/backend
node load-csv-simple.js
```

**Success output:**
```
Reading CSV from: ../data/site-tracker.csv
Found 150 records  (or however many you have)
Truncating table...
Inserting records...
✓ Successfully loaded 150 records
```

---

## ✅ Verify Import

Check that your projects are loaded:

```bash
# Count total projects
psql ktl_instructions -c "SELECT COUNT(*) FROM site_lookup;"

# View first 10 projects
psql ktl_instructions -c "SELECT project_id, project_name FROM site_lookup LIMIT 10;"

# Search for specific project
psql ktl_instructions -c "SELECT * FROM site_lookup WHERE project_id = 'YOUR-PROJECT-ID';"
```

---

## 📋 Column Mapping Guide

### Your SharePoint Columns → Our Database

Make sure your SharePoint file has these columns (names can vary, we'll map them):

| SharePoint Column | Maps To | Required |
|-------------------|---------|----------|
| Project ID / Site ID | `project_id` | ✅ |
| Project Name / Site Name | `project_name` | ✅ |
| SharePoint Folder / Folder Path | `sharepoint_folder` | ✅ |
| Site Type / Type | `site_type` | ✅ |
| Address / Site Address | `site_address` | ✅ |
| Post Code / Postcode | `site_postcode` | ✅ |
| Eastings / Easting | `eastings` | ✅ |
| Northings / Northing | `northings` | ✅ |
| Project Manager | `project_manager` | ❌ |
| Project Number | `project_number` | ❌ |
| Contractor | `contractor_name` | ❌ |
| Contact Name | `contact_person` | ❌ |
| Contact Phone | `contact_phone` | ❌ |
| Contact Email | `contact_email` | ❌ |

### If Column Names Don't Match

Edit `backend/load-csv-simple.js` to map your column names:

```javascript
const {
  'Your Column Name': project_id,  // Map your column to our field
  'Project Title': project_name,
  // ... etc
} = record;
```

---

## 🔄 Regular Updates

### When to Re-Import:

- ✅ New projects added to SharePoint
- ✅ Project details changed (address, contacts, etc.)
- ✅ Projects completed or archived
- ✅ Weekly/monthly data refresh (recommended)

### Quick Refresh Process:

```bash
# 1. Export latest SharePoint to CSV
# 2. Replace file
cp ~/Downloads/latest-export.csv data/site-tracker.csv

# 3. Reload
cd backend && node load-csv-simple.js

# 4. Done! New projects available immediately
```

---

## 🔮 Future: Automated SharePoint Sync (Phase 6)

In Phase 6, we'll add:

- **Admin UI Button**: "Sync from SharePoint"
- **Scheduled Sync**: Automatic hourly/daily refresh
- **Microsoft Graph API**: Direct SharePoint integration
- **Change Detection**: Only import changed rows
- **Sync History**: Log of all sync operations
- **Conflict Resolution**: Handle duplicate project IDs

---

## 🧪 Test After Import

1. **Start backend** (if not running):
   ```bash
   cd backend
   npx tsx watch src/server.ts
   ```

2. **Open frontend**: http://localhost:5173

3. **Test lookup**:
   - Enter one of YOUR actual Project IDs
   - Click "Lookup"
   - Form should auto-fill with YOUR project data!

4. **Verify all fields populate**:
   - KTL Project Name
   - Sharepoint Folder
   - Site Type
   - Site Address
   - Site Post Code
   - Eastings
   - Northings

---

## 📞 Support

**Questions about SharePoint file format?**
- Check the existing columns in your SharePoint file
- Match them to the required columns listed above
- Adjust the CSV loader script if needed

**Import errors?**
- Check CSV is UTF-8 encoded
- Verify required columns exist: project_id, project_name
- Check for empty rows or special characters
- View error messages for specific row issues

---

**Ready to import your actual KTL project data!** 🎯

Export the SharePoint file, place it in `data/site-tracker.csv`, and run the import script.

