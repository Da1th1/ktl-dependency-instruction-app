# Quickstart Guide: Site Instruction Form

**Version**: 1.0  
**Last Updated**: 2025-10-19  
**Prerequisites**: Node.js 20+, PostgreSQL 15+, npm/yarn

---

## Table of Contents

1. [Local Development Setup](#local-development-setup)
2. [Environment Configuration](#environment-configuration)
3. [Database Setup](#database-setup)
4. [Running the Application](#running-the-application)
5. [Testing](#testing)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### 1. Clone Repository & Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd ktl-dependency-instruction-app

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

### 2. Install Required Tools

**Docker (recommended for local PostgreSQL)**:
```bash
# macOS
brew install docker

# Or download from https://www.docker.com/products/docker-desktop
```

**Optional: PostgreSQL CLI tools**:
```bash
# macOS
brew install postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql-client-15
```

---

## Environment Configuration

### Backend Environment Variables

Create `backend/.env`:

```bash
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/site_instructions?schema=public"

# Server
PORT=3000
NODE_ENV=development

# AWS S3 (or compatible)
AWS_REGION=us-west-2
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
S3_BUCKET_NAME=site-instructions-dev
S3_UPLOAD_PREFIX=uploads/

# Email Service (Resend)
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=instructions@company.com

# Authentication (MVP - simple token)
API_TOKEN=dev-token-12345

# CSV Import
CSV_SOURCE_URL=https://example.com/sites.csv
# Or local file path for development:
CSV_SOURCE_PATH=./data/sites-sample.csv

# PDF Generation
PDF_STORAGE_PREFIX=pdfs/
PDF_TIMEOUT_MS=10000

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Frontend Environment Variables

Create `frontend/.env`:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TOKEN=dev-token-12345

# Feature Flags
VITE_ENABLE_DRAFT_SAVE=true
VITE_MAX_IMAGE_SIZE_MB=5
VITE_MAX_IMAGES=3
```

### Environment Variable Templates

For production, **never commit `.env` files**. Use `.env.example` as templates:

```bash
# Create example files (safe to commit)
cp backend/.env backend/.env.example
cp frontend/.env frontend/.env.example

# Replace sensitive values in .env.example with placeholders
```

---

## Database Setup

### Option A: Docker PostgreSQL (Recommended)

**1. Create `docker-compose.yml` in project root**:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: site-instructions-db
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB: site_instructions
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  # Optional: S3-compatible storage for local development
  minio:
    image: minio/minio:latest
    container_name: site-instructions-s3
    command: server /data --console-address ":9001"
    environment:
      MINIO_ROOT_USER: minioadmin
      MINIO_ROOT_PASSWORD: minioadmin
    ports:
      - "9000:9000"
      - "9001:9001"
    volumes:
      - minio_data:/data
    restart: unless-stopped

volumes:
  postgres_data:
  minio_data:
```

**2. Start services**:

```bash
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f postgres
```

**3. Access MinIO Console** (optional):
- Open http://localhost:9001
- Login: `minioadmin` / `minioadmin`
- Create bucket: `site-instructions-dev`
- Set bucket policy to public (for development)

**4. Update backend `.env` for MinIO**:
```bash
AWS_ENDPOINT=http://localhost:9000
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=minioadmin
AWS_SECRET_ACCESS_KEY=minioadmin
S3_BUCKET_NAME=site-instructions-dev
S3_FORCE_PATH_STYLE=true
```

### Option B: Local PostgreSQL Installation

**1. Install PostgreSQL**:
```bash
# macOS
brew install postgresql@15
brew services start postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql-15
sudo systemctl start postgresql
```

**2. Create database**:
```bash
psql -U postgres -c "CREATE DATABASE site_instructions;"
```

### Prisma Setup

**1. Generate Prisma Client**:
```bash
cd backend
npx prisma generate
```

**2. Run migrations**:
```bash
npx prisma migrate dev --name init

# This will:
# - Create database tables
# - Generate migration files
# - Update Prisma Client
```

**3. Seed database**:
```bash
npx prisma db seed

# Seeds:
# - Sample admin user
# - Sample site lookup data
```

**4. Open Prisma Studio** (optional GUI):
```bash
npx prisma studio
# Opens at http://localhost:5555
```

---

## Running the Application

### Development Mode

**Terminal 1: Backend**
```bash
cd backend
npm run dev

# Output:
# Server running on http://localhost:3000
# Database connected successfully
```

**Terminal 2: Frontend**
```bash
cd frontend
npm run dev

# Output:
# VITE ready in XXX ms
# Local: http://localhost:5173/
```

**Access the application**: http://localhost:5173

### Production Mode

**Backend**:
```bash
cd backend
npm run build
npm start
```

**Frontend**:
```bash
cd frontend
npm run build
npm run preview
```

---

## Testing

### Backend Tests

**Unit tests**:
```bash
cd backend
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

**Integration tests** (requires running database):
```bash
npm run test:integration
```

**API endpoint tests**:
```bash
# Start backend first
npm run dev

# In another terminal
npm run test:api
```

### Frontend Tests

**Component tests**:
```bash
cd frontend
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

**E2E tests** (Playwright):
```bash
# Start both backend and frontend first

cd frontend
npm run test:e2e

# Interactive mode
npm run test:e2e:ui
```

### Manual Testing Checklist

- [ ] Site ID lookup returns correct data
- [ ] Form validation shows appropriate errors
- [ ] Image upload compresses and uploads to S3
- [ ] PDF generation completes within 5 seconds
- [ ] Email delivery tracked correctly
- [ ] Admin dashboard displays statistics
- [ ] Mobile responsive design works on 320px+ screens
- [ ] Keyboard navigation functional throughout

---

## Deployment

### Backend Deployment (AWS Lambda)

**1. Install Serverless Framework**:
```bash
npm install -g serverless
```

**2. Configure `backend/serverless.yml`**:
```yaml
service: site-instructions-api

provider:
  name: aws
  runtime: nodejs20.x
  region: us-west-2
  environment:
    DATABASE_URL: ${env:DATABASE_URL}
    RESEND_API_KEY: ${env:RESEND_API_KEY}
    S3_BUCKET_NAME: ${env:S3_BUCKET_NAME}

functions:
  api:
    handler: src/lambda.handler
    events:
      - http:
          path: /{proxy+}
          method: ANY
          cors: true
```

**3. Deploy**:
```bash
cd backend
serverless deploy --stage production

# Output:
# endpoints:
#   ANY - https://abc123.execute-api.us-west-2.amazonaws.com/production/{proxy+}
```

**4. Run migrations on production database**:
```bash
# Set production DATABASE_URL
export DATABASE_URL="postgresql://user:pass@prod-db.aws.com/site_instructions"

npx prisma migrate deploy
```

### Frontend Deployment (Vercel)

**1. Install Vercel CLI**:
```bash
npm install -g vercel
```

**2. Configure `frontend/vercel.json`**:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_BASE_URL": "@api_base_url"
  }
}
```

**3. Deploy**:
```bash
cd frontend
vercel --prod

# Set environment variables in Vercel dashboard
# Settings > Environment Variables:
# - VITE_API_BASE_URL=https://your-api-url.com/api
# - VITE_API_TOKEN=<production-token>
```

### Alternative: Docker Deployment

**1. Create `backend/Dockerfile`**:
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npx prisma generate

EXPOSE 3000
CMD ["npm", "start"]
```

**2. Create `frontend/Dockerfile`**:
```dockerfile
FROM node:20-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**3. Build and push**:
```bash
# Backend
docker build -t site-instructions-backend:latest ./backend
docker push <your-registry>/site-instructions-backend:latest

# Frontend
docker build -t site-instructions-frontend:latest ./frontend
docker push <your-registry>/site-instructions-frontend:latest
```

**4. Deploy to ECS/Kubernetes**:
```bash
# Example: AWS ECS with Fargate
aws ecs create-service \
  --cluster production \
  --service-name site-instructions-api \
  --task-definition site-instructions-backend \
  --desired-count 2 \
  --launch-type FARGATE
```

---

## Production Checklist

### Security

- [ ] Change all default passwords and API tokens
- [ ] Enable HTTPS/TLS for all endpoints
- [ ] Configure CORS to allow only production domains
- [ ] Store secrets in AWS Secrets Manager or similar
- [ ] Enable S3 bucket encryption at rest
- [ ] Set up API rate limiting
- [ ] Enable authentication (replace simple token with JWT/OAuth)

### Monitoring

- [ ] Set up application logging (CloudWatch, Datadog, etc.)
- [ ] Configure error tracking (Sentry, Rollbar)
- [ ] Set up uptime monitoring (Pingdom, UptimeRobot)
- [ ] Create CloudWatch alarms for:
  - API error rate > 5%
  - PDF generation failures
  - Email delivery failures
  - Database connection errors

### Performance

- [ ] Enable CloudFront CDN for frontend
- [ ] Configure S3 lifecycle policies (archive old files to Glacier)
- [ ] Set up database connection pooling
- [ ] Enable API response caching
- [ ] Configure auto-scaling for backend

### Backup & Recovery

- [ ] Enable automated RDS backups (daily snapshots)
- [ ] Set up S3 versioning for uploaded files
- [ ] Document disaster recovery procedures
- [ ] Test backup restoration process

---

## Troubleshooting

### Database Connection Errors

**Error**: `Error: P1001: Can't reach database server`

**Solution**:
```bash
# Check PostgreSQL is running
docker-compose ps postgres

# Test connection
psql $DATABASE_URL -c "SELECT 1;"

# Verify DATABASE_URL format
# Should be: postgresql://user:password@host:port/database
```

### PDF Generation Timeout

**Error**: `PDF generation timed out after 10 seconds`

**Solution**:
1. Check available memory: PDF generation requires ~100-150MB
2. Increase timeout in `.env`: `PDF_TIMEOUT_MS=20000`
3. Switch from Puppeteer to PDFKit if using Puppeteer

### Image Upload Fails

**Error**: `Failed to upload image to S3`

**Solution**:
```bash
# Test S3 credentials
aws s3 ls s3://your-bucket-name --profile your-profile

# Check S3 bucket CORS configuration
aws s3api get-bucket-cors --bucket your-bucket-name

# Required CORS policy:
{
  "CORSRules": [
    {
      "AllowedOrigins": ["http://localhost:5173", "https://your-domain.com"],
      "AllowedMethods": ["PUT", "POST", "GET"],
      "AllowedHeaders": ["*"],
      "ExposeHeaders": ["ETag"],
      "MaxAgeSeconds": 3000
    }
  ]
}
```

### Email Not Sending

**Error**: `Failed to send email via Resend`

**Solution**:
```bash
# Test Resend API key
curl https://api.resend.com/emails \
  -H "Authorization: Bearer $RESEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "onboarding@resend.dev",
    "to": "your-email@example.com",
    "subject": "Test",
    "html": "<p>Test email</p>"
  }'

# Check Resend dashboard for rate limits and quota
# https://resend.com/dashboard
```

### CSV Import Fails

**Error**: `CSV import failed: invalid format`

**Solution**:
1. Verify CSV has required columns: `siteId, siteName, location, region`
2. Check for special characters in CSV (use UTF-8 encoding)
3. Test with sample CSV:

```csv
siteId,siteName,location,region,siteType
SITE-001,Downtown Tower A,123 Main St,Northwest,Tower
SITE-002,Suburban Hub B,456 Oak Ave,Northwest,Facility
```

4. Validate manually:
```bash
cd backend
node -e "
  const fs = require('fs');
  const { parse } = require('csv-parse/sync');
  const csv = fs.readFileSync('./data/sites.csv', 'utf-8');
  const records = parse(csv, { columns: true });
  console.log('Parsed', records.length, 'rows');
  console.log('Sample:', records[0]);
"
```

### Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port in .env
PORT=3001
```

---

## Useful Commands

### Database

```bash
# Reset database (⚠️ deletes all data)
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name add_new_field

# Deploy migrations (production)
npx prisma migrate deploy

# Generate Prisma Client after schema changes
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

### Docker

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart service
docker-compose restart postgres

# Access PostgreSQL shell
docker-compose exec postgres psql -U postgres -d site_instructions
```

### Development

```bash
# Backend
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm test            # Run tests

# Frontend
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm test            # Run Vitest tests
npm run test:e2e     # Run Playwright E2E tests
```

---

## Next Steps

After completing setup:

1. **Review Constitution**: Read `.specify/memory/constitution.md` for coding standards
2. **Explore Codebase**: Review component structure and API endpoints
3. **Run Tests**: Ensure all tests pass before making changes
4. **Check Tasks**: See `specs/001-site-instruction-form/tasks.md` for implementation tasks
5. **Review API Docs**: Explore `specs/001-site-instruction-form/contracts/openapi.yaml`

---

## Support & Resources

- **Internal Docs**: `/specs/001-site-instruction-form/`
- **Prisma Docs**: https://www.prisma.io/docs/
- **React Docs**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Resend API**: https://resend.com/docs
- **AWS S3 SDK**: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/

**Status**: ✅ Ready for development  
**Last Verified**: 2025-10-19

