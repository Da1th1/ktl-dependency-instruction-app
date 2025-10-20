# Quick Start Guide

## ✅ Setup Complete!

Your database is ready with 5 test sites loaded.

## What's Running

- ✅ **PostgreSQL**: Running on port 5432
- ✅ **Database**: `ktl_instructions` created
- ✅ **Tables**: `site_lookup` and `instructions` created
- ✅ **Sample Data**: 5 sites loaded (SITE-001 through SITE-005)
- 🟡 **Backend Server**: Starting on port 3001

## Test the Application

### 1. Check Backend Status

Wait a few seconds for the backend to fully start, then test:

```bash
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "...",
  "uptime": ...
}
```

### 2. Test Site Lookup

```bash
curl http://localhost:3001/api/sites/SITE-001
```

Expected: Site data for Highway 101 Bridge Construction

### 3. Start Frontend

In a new terminal:

```bash
cd /Users/davidmassey/ktl-dependency-instruction-app
npm run dev
```

Then visit: **http://localhost:5173**

## Test Workflow

1. **Enter Site ID**: Try `SITE-001`, `SITE-002`, etc.
2. **Click Lookup**: Watch fields auto-populate!
3. **Complete Form**: Fill any remaining mandatory fields
4. **Upload Photos**: Add 1-3 images (optional but recommended)
5. **Generate PDF**: Click "Generate Instruction" button
6. **Download**: PDF downloads automatically

## Available Test Sites

```
SITE-001 - Highway 101 Bridge Construction (San Francisco, CA)
SITE-002 - Downtown Plaza Renovation (Los Angeles, CA)
SITE-003 - Harbor District Development (San Diego, CA)
SITE-004 - Airport Terminal Expansion (Sacramento, CA)
SITE-005 - Residential Complex Phase 1 (Oakland, CA)
```

## Configuration Needed (For Full Functionality)

Edit `/Users/davidmassey/ktl-dependency-instruction-app/.env`:

```env
# These work locally:
DATABASE_URL=postgresql://localhost:5432/ktl_instructions
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ktl_instructions
DB_USER=davidmassey
DB_PASSWORD=

# Configure these for AWS S3 (image/PDF storage):
S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret

# Configure for email sending (Phase 4):
SENDGRID_API_KEY=your_key
SENDGRID_FROM_EMAIL=noreply@yourcompany.com
```

## Troubleshooting

### Backend won't start?

```bash
# Check if port 3001 is in use
lsof -i :3001

# Kill existing process if needed
kill -9 <PID>

# Restart backend
cd backend && npx tsx watch src/server.ts
```

### Database connection issues?

```bash
# Verify PostgreSQL is running
brew services list | grep postgresql

# Restart if needed
brew services restart postgresql@14
```

### Can't install dependencies?

```bash
# Use ARM64 architecture (for Apple Silicon Macs)
cd backend
rm -rf node_modules package-lock.json
arch -arm64 npm install
```

## What's Working

✅ **Site Lookup**: Backend API ready  
✅ **Database**: PostgreSQL with sample data  
✅ **CSV Import**: 5 test sites loaded  
✅ **PDF Generation**: Service ready (needs S3 for storage)  
✅ **Frontend**: React app with form validation  

🟡 **Image Upload**: Needs S3 configuration  
🟡 **Email Sending**: Ready but needs SendGrid API key  

## Next Steps

1. **Test without S3**: Form works, but PDF generation needs S3
2. **Configure S3**: Create bucket and add credentials to `.env`
3. **Test Full Workflow**: Site lookup → Form → Photos → PDF → Download
4. **Optional**: Configure SendGrid for email delivery (Phase 4)

---

**Status**: 🚀 **Backend running, frontend ready to start!**

Visit http://localhost:5173 once you start the frontend with `npm run dev`

