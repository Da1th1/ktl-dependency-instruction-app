# 📊 Data Source Configuration

## Primary Data Source: SharePoint Excel File

**SharePoint URL**: https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0

This SharePoint file is the **master source of truth** for all project information used in the Project ID lookup feature.

---

## 🔄 How the Lookup Works

```
SharePoint Excel File (Master Data)
         ↓
    Export to CSV
         ↓
Load into PostgreSQL Database (site_lookup table)
         ↓
Frontend queries via API (/api/projects/:projectId)
         ↓
Auto-populates form fields
```

---

## 📥 Importing SharePoint Data

### Method 1: Manual Export & Import (Recommended for MVP)

**Step 1: Export from SharePoint**
1. Open the SharePoint file: https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0
2. Click "File" → "Save As" → "Download a Copy"
3. Open in Excel
4. Click "File" → "Save As" → Choose "CSV UTF-8 (Comma delimited) (*.csv)"
5. Save as `site-tracker.csv`

**Step 2: Place CSV in correct location**
```bash
# Move the downloaded CSV to the data folder
mv ~/Downloads/site-tracker.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv
```

**Step 3: Load into database**
```bash
cd /Users/davidmassey/ktl-dependency-instruction-app/backend
node load-csv-simple.js
```

**Expected output:**
```
Reading CSV from: ../data/site-tracker.csv
Found X records
Truncating table...
Inserting records...
✓ Successfully loaded X records
```

### Method 2: Direct SharePoint API Integration (Future Enhancement)

For automated syncing, we can implement:
- Microsoft Graph API integration
- OAuth authentication to SharePoint
- Scheduled background job to sync data
- Webhook notifications when SharePoint file changes

This would be implemented in **Phase 6 (User Story 4)** - Tracker Data Refresh.

---

## 📋 Required CSV Columns

Your SharePoint Excel file should have these columns (headers must match):

### Required Columns:
| Column Name | Description | Example |
|-------------|-------------|---------|
| `project_id` | Unique project identifier | PROJ-001 |
| `project_name` | KTL Project Name | M25 Junction Upgrade |
| `sharepoint_folder` | SharePoint folder path | /sites/ktl/M25 |
| `site_type` | Type of site | Highway |
| `site_address` | Physical address | M25 Junction 15, Surrey |
| `site_postcode` | UK Post code | GU24 8HQ |
| `eastings` | Coordinate | 501234 |
| `northings` | Coordinate | 156789 |

### Optional Columns:
- `project_manager` - Project manager name
- `project_number` - Alternative project reference
- `contractor_name` - Main contractor
- `contact_person` - Site contact
- `contact_phone` - Contact phone number
- `contact_email` - Contact email

Any additional columns will be stored in the `additional_data` JSONB field.

---

## 🔧 CSV Loader Script

The script at `backend/load-csv-simple.js` handles the import:

**Features:**
- ✅ Truncates old data before import
- ✅ Validates required fields (project_id, project_name)
- ✅ Handles missing optional fields gracefully
- ✅ Creates indexes for fast lookups
- ✅ Reports success/error count

**Usage:**
```bash
# Load default CSV (data/site-tracker.csv)
cd backend && node load-csv-simple.js

# Load from specific path
cd backend && node load-csv-simple.js /path/to/your/file.csv
```

---

## 🔄 Keeping Data in Sync

### Current Process (Manual):
1. Update SharePoint file as projects change
2. Export to CSV
3. Run load script to refresh database
4. New projects immediately available for lookup

### Future Automation (Phase 6):
- Admin "Reload Data" button in UI
- Scheduled sync (hourly/daily)
- SharePoint webhook integration
- Real-time sync via Microsoft Graph API

---

## 🧪 Testing with SharePoint Data

1. **Export your actual SharePoint file** to CSV
2. **Verify column names match** the required list above
3. **Load into database**:
   ```bash
   cd backend
   node load-csv-simple.js
   ```
4. **Verify import**:
   ```bash
   psql ktl_instructions -c "SELECT COUNT(*) FROM site_lookup;"
   psql ktl_instructions -c "SELECT project_id, project_name FROM site_lookup LIMIT 10;"
   ```
5. **Test lookup**: Enter a Project ID from your data in the form

---

## 📝 CSV Format Example

```csv
project_id,project_name,sharepoint_folder,site_type,site_address,site_postcode,eastings,northings
PROJ-001,M25 Junction 15 Upgrade,/sites/ktl/M25,Highway,M25 Junction 15,GU24 8HQ,501234,156789
PROJ-002,HS2 Birmingham,/sites/ktl/HS2,Railway,Birmingham Station,B5 4AA,402156,287654
PROJ-003,Thames Crossing,/sites/ktl/Thames,Bridge,Dartford Thames,DA1 5PT,558234,175432
```

---

## 🔒 Security Considerations

**SharePoint Access:**
- Link requires authentication to your SharePoint account
- File is private to KTL Group users
- Consider using service account for automated access

**Database:**
- Project data cached in local PostgreSQL
- No sensitive credentials stored (only reference data)
- Regular sync keeps data current

---

## 🎯 Next Steps

1. **Export your SharePoint file** from the provided URL
2. **Save as CSV** with matching column names
3. **Place in** `/Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv`
4. **Run import**: `cd backend && node load-csv-simple.js`
5. **Test lookup** with your real Project IDs!

Once you export the actual SharePoint data and load it, the Project ID lookup will work with your real project information instead of the test data (PROJ-001 through PROJ-005).

---

**Note**: The current test data (PROJ-001 to PROJ-005) will be replaced when you import your actual SharePoint data.

