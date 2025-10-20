# 📥 How to Import Your SharePoint File - Step by Step

## Your SharePoint File
https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0

---

## 🚀 Method 1: Export from SharePoint (Recommended)

### Step 1: Open SharePoint File

1. Click this link: https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0
2. Sign in with your KTL account if needed
3. The Excel file should open in your browser or Excel app

### Step 2: Download as Excel File

**If in Browser (Excel Online):**
- Click the **three dots (•••)** at top right
- Click **Download**
- File downloads to your Downloads folder

**If in Excel Desktop:**
- File is already open - continue to Step 3

### Step 3: Save as CSV

**In Excel (Desktop or Online downloaded file):**
1. Click **File** menu
2. Click **Save As** or **Export**
3. Choose **CSV UTF-8 (Comma delimited) (*.csv)**
4. **IMPORTANT**: Save it as exactly `site-tracker.csv`
5. Choose your Downloads folder or Desktop
6. Click **Save**

### Step 4: Copy CSV to Project Folder

**Open Terminal** and run:

```bash
# Copy from Downloads
cp ~/Downloads/site-tracker.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv

# OR if you saved to Desktop
cp ~/Desktop/site-tracker.csv /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv
```

### Step 5: Import into Database

```bash
cd /Users/davidmassey/ktl-dependency-instruction-app/backend
node load-csv-simple.js
```

**You should see:**
```
Reading CSV from: ../data/site-tracker.csv
Found 150 records  (your actual count)
Truncating table...
Inserting records...
✓ Successfully loaded 150 records
```

### Step 6: Test Your Project

1. **Go to** http://localhost:5173
2. **Enter** `73527_11` in Project ID field
3. **Click** "Lookup"
4. **Success!** All fields auto-fill ✓

---

## 🔄 Method 2: If SharePoint Won't Download

### Use SharePoint Desktop Sync

1. **Open** the SharePoint folder in your File Explorer
2. **Right-click** the Excel file
3. **Open with Excel** (Desktop app)
4. **Save As** → CSV UTF-8
5. Continue from Step 4 above

---

## 🔍 Verify Your CSV Format

After exporting, check the CSV has the right structure:

```bash
# View first few lines
head -5 /Users/davidmassey/ktl-dependency-instruction-app/data/site-tracker.csv
```

**Should look like:**
```
project_id,project_name,site_address,site_postcode,...
73527_11,Your Project Name,Address,Postcode,...
73528_12,Another Project,Address,Postcode,...
```

**First column should have IDs like**: `73527_11`, `73528_12`, etc.

---

## ⚠️ Column Name Mapping

If your SharePoint columns have different names:

### Common Variations:

| Your Column | Maps To | Adjust In |
|-------------|---------|-----------|
| `ID` or `Site ID` | `project_id` | CSV header |
| `Name` or `Site Name` | `project_name` | CSV header |
| `Type` | `site_type` | CSV header |
| `Postcode` or `Post Code` | `site_postcode` | CSV header |

**Quick Fix**: Open the CSV in a text editor and rename the first row (headers) to match:
```csv
project_id,project_name,site_type,site_address,site_postcode,eastings,northings
```

---

## 🆘 Troubleshooting

### "0 records loaded"
- Check CSV isn't empty
- Check it has headers in first row
- Verify at least `project_id` and `project_name` columns exist

### "Missing project_id or project_name"
- Column names don't match
- Rename headers to `project_id` and `project_name`

### "Permission denied"
- Make sure you have write access to the data folder
- Try: `chmod +w data/site-tracker.csv`

### SharePoint Won't Download
- Try different browser (Chrome, Edge)
- Ask IT for download permissions
- Use SharePoint sync to local folder

---

## ✅ After Successful Import

**Test immediately:**
```bash
# Check your project is there
psql ktl_instructions -c "SELECT project_id, project_name FROM site_lookup WHERE project_id = '73527_11';"
```

**Expected**: Should show your project details!

**Then in browser:**
1. Refresh http://localhost:5173
2. Enter `73527_11`
3. Click "Lookup"
4. All fields auto-fill! ✓

---

## 🎯 Summary

```
SharePoint File
    ↓ (Download)
Excel File
    ↓ (Save As CSV)
site-tracker.csv
    ↓ (Copy to data/)
data/site-tracker.csv
    ↓ (Run import script)
PostgreSQL Database
    ↓ (Lookup API)
Auto-Fill Form! ✓
```

---

**Start with Step 1**: Open your SharePoint link and download the file!

Need help with any specific step? Let me know!

