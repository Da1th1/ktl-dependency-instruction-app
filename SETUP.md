# KTL Dependency Instruction App - Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- AWS S3 account (for file storage)
- SendGrid account (for email delivery)

## Quick Start

### 1. Clone and Install Dependencies

```bash
# Install all dependencies (frontend + backend)
npm run setup
```

### 2. Database Setup

**Create PostgreSQL Database:**

```bash
# Using psql
createdb ktl_instructions

# Or connect to PostgreSQL and run:
CREATE DATABASE ktl_instructions;
```

### 3. Environment Configuration

**Copy the example environment file:**

```bash
cp .env.example .env
```

**Edit `.env` with your actual credentials:**

```env
# Database Configuration
DATABASE_URL=postgresql://localhost:5432/ktl_instructions
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ktl_instructions
DB_USER=postgres
DB_PASSWORD=your_actual_password

# AWS S3 Configuration
S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key

# SendGrid Configuration
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@yourcompany.com
SENDGRID_FROM_NAME=Your Company Name

# Application Configuration
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# CSV Tracker Configuration
TRACKER_CSV_PATH=./data/site-tracker.csv
```

### 4. Run Database Migrations

```bash
npm run backend:migrate
```

This will create the necessary database tables:
- `site_lookup` - Stores site information from CSV
- `instructions` - Stores instruction history

### 5. Prepare Sample Data

**Create the data directory and sample CSV:**

```bash
mkdir -p data
```

**Create `data/site-tracker.csv` with sample data:**

```csv
site_id,site_name,address,city,state,zip_code,project_manager,project_number,contractor_name,contact_person,contact_phone,contact_email
SITE-001,Highway 101 Bridge,123 Main St,San Francisco,CA,94102,John Doe,KTL-2025-001,ABC Construction,Jane Smith,555-123-4567,jane@abc.com
SITE-002,Downtown Plaza,456 Oak Ave,Los Angeles,CA,90001,Bob Johnson,KTL-2025-002,XYZ Builders,Mike Wilson,555-987-6543,mike@xyz.com
```

**Load the CSV data into the database:**

```bash
npm run backend:load-csv
```

Or specify a custom CSV path:

```bash
cd backend && npm run load-csv /path/to/your/tracker.csv
```

### 6. Start Development Servers

**Option A: Start both frontend and backend together**

```bash
npm run dev:all
```

**Option B: Start separately**

In terminal 1 (Frontend):
```bash
npm run dev
```

In terminal 2 (Backend):
```bash
npm run backend:dev
```

## Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

## Project Structure

```
ktl-dependency-instruction-app/
├── src/                          # Frontend React app
│   ├── components/               # React components
│   ├── types/                    # TypeScript type definitions
│   └── services/                 # API client services
├── backend/                      # Backend Node.js API
│   └── src/
│       ├── controllers/          # Request handlers
│       ├── routes/               # API routes
│       ├── services/             # Business logic
│       ├── repositories/         # Database access
│       ├── middleware/           # Express middleware
│       ├── utils/                # Utility functions
│       ├── scripts/              # Maintenance scripts
│       ├── templates/            # PDF templates
│       └── migrations/           # Database migrations
├── data/                         # CSV tracker files
└── specs/                        # Feature specifications

## Available Scripts

### Frontend
- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run backend:dev` - Start backend development server
- `npm run backend:build` - Build backend for production
- `npm run backend:start` - Start production backend
- `npm run backend:migrate` - Run database migrations
- `npm run backend:load-csv` - Load CSV data into database

### Combined
- `npm run setup` - Install all dependencies
- `npm run dev:all` - Start both frontend and backend

## Troubleshooting

### Database Connection Failed

Make sure PostgreSQL is running:
```bash
# macOS (Homebrew)
brew services start postgresql

# Linux
sudo systemctl start postgresql

# Check connection
psql -U postgres -d ktl_instructions
```

### Port Already in Use

If port 3001 or 5173 is in use, you can change them:
- Frontend: Edit `vite.config.ts` to change port
- Backend: Edit `.env` and change `PORT` value

### CSV Load Fails

Ensure:
1. CSV file exists at the specified path
2. CSV has proper headers matching expected columns
3. At least `site_id` and `site_name` columns are present

### S3 Upload Issues

Verify:
1. AWS credentials are correct in `.env`
2. S3 bucket exists and is accessible
3. CORS is configured on the S3 bucket:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST"],
    "AllowedOrigins": ["http://localhost:5173"],
    "ExposeHeaders": []
  }
]
```

## Next Steps

1. **Configure S3 Bucket**: Set up your S3 bucket for file storage
2. **Configure SendGrid**: Set up SendGrid for email delivery
3. **Load Production CSV**: Import your actual site tracker data
4. **Test Workflow**: Try creating a test instruction end-to-end
5. **Deploy**: Follow deployment guide when ready for production

## Support

For issues or questions, refer to:
- [Specification](./specs/001-site-instruction-form/spec.md)
- [Implementation Tasks](./specs/001-site-instruction-form/tasks.md)
- [Project Summary](./PROJECT_SUMMARY.md)

