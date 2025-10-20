# 🎯 KTL Instruction Form - Complete System Overview

**Status**: ✅ MVP Ready for Testing  
**Data Source**: SharePoint Excel File  
**Frontend**: http://localhost:5173 (Running)

---

## 📊 What This System Does

Creates professional instruction documents for KTL construction projects with:

1. **Project ID Lookup** - Enter project ID, auto-fills all project details from SharePoint data
2. **7 Project Info Fields** - KTL name, SharePoint folder, site type, address, postcode, coordinates
3. **6 Instruction Types** - Dependency, Technical, Safety, Quality, Environmental, Access
4. **Dynamic Form** - Fields change based on instruction type selected
5. **Photo Upload** - Up to 3 site photos per instruction
6. **PDF Generation** - Professional formatted PDFs matching your templates
7. **Email Delivery** - Send PDFs to suppliers/contractors

---

## 🗂️ Data Source: SharePoint

**Master File**: https://ktlgroup-my.sharepoint.com/:x:/g/personal/david_massey_ktleurope_com/EeCIatuTDfZIjgQ8d-xHAv8B5kUwwu1uta-L36RekIe5mA?e=DscrI0

### Current Setup:
- ✅ Sample data loaded (5 test projects: PROJ-001 through PROJ-005)
- ✅ Import script ready for your real SharePoint data
- ✅ Database configured with all new fields

### To Use YOUR Projects:
1. Export SharePoint file to CSV
2. Save as `data/site-tracker.csv`
3. Run: `cd backend && node load-csv-simple.js`

**See**: [SHAREPOINT_IMPORT_GUIDE.md](./SHAREPOINT_IMPORT_GUIDE.md) for detailed steps

---

## 🚀 Current Application Status

### ✅ Frontend: RUNNING
**URL**: http://localhost:5173

Features working:
- ✅ Project ID lookup field
- ✅ 7 new project info fields (KTL name, SharePoint folder, etc.)
- ✅ Instruction type dropdown (6 types)
- ✅ Dynamic sections that change based on instruction type
- ✅ Photo upload interface (up to 3 images)
- ✅ Additional notes field
- ✅ Professional Tailwind UI

### ⚠️ Backend: Manual Start Required

Due to tsx architecture issues, start backend manually:

**Open a NEW terminal** and run:
```bash
cd /Users/davidmassey/ktl-dependency-instruction-app/backend
npx tsx watch src/server.ts
```

Watch for:
```
✓ Database connection established successfully
✓ Server running on http://localhost:3001
```

---

## 🧪 Test the Application

### Test 1: View the Form (Works NOW)
1. Open: http://localhost:5173
2. See all form sections
3. Try selecting different instruction types from dropdown
4. Watch the form fields change dynamically!

### Test 2: Project Lookup (Needs Backend)
1. Start backend (see above)
2. Enter `PROJ-001` in Project ID field
3. Click "Lookup"
4. Form auto-fills with M25 Junction 15 Upgrade data

### Test 3: Dynamic Instruction Types
1. Select "Dependency Instruction" → See dependency fields
2. Select "Safety Instruction" → See safety fields (Hazard, Risk, PPE, etc.)
3. Select "Quality Instruction" → See quality fields (Standards, Tests, etc.)
4. Each type shows completely different relevant fields!

### Test 4: Complete Workflow (When Backend Ready)
1. Lookup project (PROJ-001)
2. Select instruction type (e.g., "Safety")
3. Fill in the dynamic safety fields
4. Upload 1-3 photos
5. Click "Generate Instruction"
6. PDF downloads automatically

---

## 📋 Sample Test Projects (Currently Loaded)

```
PROJ-001 - M25 Junction 15 Upgrade (Highway, GU24 8HQ)
PROJ-002 - HS2 Birmingham Station (Railway, B5 4AA)
PROJ-003 - Thames Crossing Development (Bridge, DA1 5PT)
PROJ-004 - Heathrow Terminal 6 (Airport, TW6 2GA)
PROJ-005 - Manchester Tram Extension (Light Rail, M1 1AD)
```

These will be replaced when you import your actual SharePoint data.

---

## 🎨 Instruction Types Available

### 1. Dependency Instruction
Perfect for: Task dependencies, team coordination
**Fields**: Dependency Type, Priority, Description, Required By, Duration, Dependencies

### 2. Technical Instruction
Perfect for: Equipment specs, technical requirements
**Fields**: Equipment Required, Materials Required, Special Requirements, Quality Standards

### 3. Safety Instruction
Perfect for: Hazard management, safety procedures
**Fields**: Hazard Type, Risk Level, Control Measures, PPE Required, Emergency Procedures

### 4. Quality Instruction
Perfect for: Quality control, inspections
**Fields**: Quality Standard, Inspection Requirements, Test Methods, Acceptance Criteria, Documentation

### 5. Environmental Instruction
Perfect for: Environmental compliance, controls
**Fields**: Environmental Aspect, Control Measures, Compliance Requirements, Monitoring & Reporting

### 6. Access Instruction
Perfect for: Site access, logistics
**Fields**: Access Type, Route, Restrictions, Contact, Hours, Parking

---

## 📁 Project Structure

```
ktl-dependency-instruction-app/
├── data/
│   └── site-tracker.csv          ← Your SharePoint export goes here
├── backend/
│   ├── load-csv-simple.js        ← Import script
│   └── src/
│       ├── routes/projects.routes.ts  ← /api/projects endpoint
│       ├── services/...          ← S3, Email, PDF, Lookup
│       └── server.ts             ← Express server
├── src/
│   ├── components/
│   │   ├── ProjectIdLookup.tsx          ← Project ID lookup
│   │   ├── ProjectInfoSectionUpdated.tsx← 7 project fields
│   │   ├── InstructionTypeSelector.tsx  ← Dropdown
│   │   └── DynamicInstructionSection.tsx← 6 dynamic field sets
│   └── types/form.ts             ← TypeScript types
└── specs/
    └── 001-site-instruction-form/
        ├── spec.md               ← Requirements
        ├── tasks.md              ← Implementation tasks
        └── plan.md               ← Technical plan
```

---

## 🔧 Key Files

| File | Purpose |
|------|---------|
| `SHAREPOINT_IMPORT_GUIDE.md` | How to import SharePoint data |
| `DATA_SOURCE.md` | Data source documentation |
| `CURRENT_STATUS.md` | Application status |
| `FORM_UPDATED.md` | Recent form changes |
| `START_BACKEND.sh` | Backend startup script |

---

## ⚡ Quick Commands

```bash
# Import SharePoint data
cd backend && node load-csv-simple.js

# Start backend
cd backend && npx tsx watch src/server.ts

# Start frontend (separate terminal)
npm run dev

# Check database
psql ktl_instructions -c "SELECT project_id, project_name FROM site_lookup LIMIT 10;"

# View logs
tail -f backend.log
tail -f frontend.log
```

---

## 🎯 Next Steps

1. **✅ Test frontend** - http://localhost:5173 (available NOW)
2. **📥 Export SharePoint** - Get your actual project data
3. **🔄 Import data** - Run load-csv-simple.js
4. **🚀 Start backend** - Manual terminal start
5. **🧪 Test lookup** - Try your real Project IDs
6. **📄 Generate PDF** - Complete workflow test

---

## 💡 Key Features Implemented

✅ **Smart Lookup** - Type-ahead from SharePoint data  
✅ **Auto-Populate** - 7 fields filled instantly  
✅ **Dynamic Forms** - 6 different instruction types  
✅ **Flexible** - Works with or without backend  
✅ **Professional UI** - Modern, responsive design  
✅ **Type-Safe** - Full TypeScript coverage  
✅ **Validated** - Real-time field validation  

---

## 🔒 Data Flow

```
SharePoint Excel
     ↓
Export to CSV
     ↓
Import Script (load-csv-simple.js)
     ↓
PostgreSQL Database (site_lookup table)
     ↓
Backend API (/api/projects/:projectId)
     ↓
Frontend Auto-Populate
     ↓
User Completes Form
     ↓
PDF Generated
     ↓
Email to Suppliers
```

---

**🎉 The system is ready! Visit http://localhost:5173 to explore the new dynamic form structure!**

When you're ready, export your SharePoint data and import it to work with your actual KTL projects.

