# KTL Dependency Instruction Application

A comprehensive web application for creating, managing, and distributing dependency instruction documents with automated site lookup, PDF generation, and email delivery.

## 🎯 Features

- **Site ID Lookup**: Auto-populate form fields from master tracker CSV
- **Rich Form Interface**: PowerApps-style form with validation and real-time feedback
- **Image Upload**: Up to 3 site photos with direct S3 upload
- **PDF Generation**: Professional PDF documents matching Excel template branding
- **Email Distribution**: Automated email delivery with retry logic
- **Admin Dashboard**: Manage instructions, resend emails, download PDFs
- **CSV Data Management**: Scheduled and manual refresh of site lookup data

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Storage**: AWS S3 (or LocalStack for local development)
- **Email**: SendGrid API
- **Queue**: BullMQ with Redis
- **PDF**: PDFKit

### System Components
```
┌─────────────┐
│   Browser   │
│  (React UI) │
└──────┬──────┘
       │
       ├─ Site ID Lookup ──────► [Backend API] ──► [PostgreSQL]
       ├─ Form Submission ──────► [Backend API] ──► [PostgreSQL]
       ├─ Image Upload ─────────► [S3 Presigned URL] ──► [AWS S3]
       └─ Send Instruction ─────► [Backend API] ──► [Email Queue]
                                          │
                                          ├─► [PDF Generator] ──► [AWS S3]
                                          └─► [Email Worker] ──► [SendGrid]
```

## 🚀 Quick Start

### Prerequisites
- Node.js 20 or higher
- Docker & Docker Compose
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ktl-dependency-instruction-app
```

2. **Start infrastructure services**
```bash
docker-compose up -d
```
This starts PostgreSQL, Redis, and LocalStack (S3).

3. **Backend setup**
```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

4. **Frontend setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Health check: http://localhost:3000/health

### Environment Configuration

Create `backend/.env`:
```env
DATABASE_URL="postgresql://ktl_user:ktl_password@localhost:5432/ktl_instructions"
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="test"
AWS_SECRET_ACCESS_KEY="test"
S3_BUCKET_NAME="ktl-instruction-files"
S3_ENDPOINT="http://localhost:4566"
SENDGRID_API_KEY="your-sendgrid-api-key"
EMAIL_FROM="noreply@ktl.com"
EMAIL_FROM_NAME="KTL Dependency Instructions"
NODE_ENV="development"
PORT=3000
FRONTEND_URL="http://localhost:5173"
REDIS_URL="redis://localhost:6379"
CSV_FILE_PATH="./data/site-tracker.csv"
```

Create `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## 📖 Usage

### Creating an Instruction

1. **Enter Site ID** to auto-populate project information
2. **Complete the form** with dependency details, technical requirements, and schedule
3. **Upload site photos** (up to 3 images)
4. **Add notes** if needed
5. **Generate PDF** or **Send directly** to suppliers

### Admin Operations

Access admin dashboard at `/admin` to:
- View all submitted instructions
- Download PDFs
- Resend instructions to new recipients
- Delete old records
- Reload CSV site data
- View system statistics

### CSV Data Management

The system maintains a lookup table from a master CSV file:
- **Automatic refresh**: Daily at 2 AM (configurable)
- **Manual refresh**: Admin dashboard "Reload Data" button
- **CSV format**: See `FORM_STRUCTURE.md` for required columns

## 🛠️ Development

### Project Structure
```
├── backend/
│   ├── src/
│   │   ├── api/              # REST API routes
│   │   ├── services/         # Business logic
│   │   ├── workers/          # Background jobs
│   │   ├── lib/              # Utilities
│   │   └── prisma/           # Database schema
│   └── tests/
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API client
│   │   └── types/            # TypeScript types
│   └── tests/
├── docker-compose.yml
└── specs/                     # Feature specifications
```

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run test` - Run tests
- `npm run prisma:studio` - Open Prisma Studio

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### API Endpoints

See `IMPLEMENTATION_STATUS.md` for complete API documentation.

Key endpoints:
- `GET /api/sites/:siteId` - Site lookup
- `POST /api/instructions` - Submit form
- `POST /api/instructions/:id/send` - Send instruction
- `GET /api/admin/instructions` - List instructions
- `POST /api/admin/reload-csv` - Reload CSV data

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test:unit
npm run test:integration

# Frontend tests
cd frontend
npm test
```

## 📦 Deployment

### Docker Production Build

```bash
# Build images
docker build -t ktl-backend ./backend
docker build -t ktl-frontend ./frontend

# Run with docker-compose
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Setup
1. Set production environment variables
2. Configure AWS S3 bucket and IAM roles
3. Set up SendGrid API key
4. Configure PostgreSQL database
5. Set up Redis instance
6. Configure domain and SSL certificates

See `IMPLEMENTATION_STATUS.md` for detailed deployment guide.

## 🔒 Security

- Environment variables for sensitive data
- CORS configured for frontend domain only
- Rate limiting on all API endpoints
- Input validation with Zod
- SQL injection prevention with Prisma
- File upload validation (type, size)
- Presigned URLs for temporary S3 access

## 📚 Documentation

- **IMPLEMENTATION_STATUS.md** - Complete implementation status and architecture
- **FORM_STRUCTURE.md** - Form fields and validation rules
- **PROJECT_SUMMARY.md** - Project overview
- **specs/** - Feature specifications and requirements

## 🤝 Contributing

1. Create a feature branch from `main`
2. Follow the naming convention: `<ticket-number>-<feature-name>`
3. Write tests for new features
4. Update documentation
5. Submit a pull request

## 📄 License

Copyright © 2025 KTL Construction. All rights reserved.

## 🆘 Support

For issues and questions:
1. Check `IMPLEMENTATION_STATUS.md` for known issues
2. Review API documentation
3. Contact the development team

## 🎉 Acknowledgments

Built with modern web technologies:
- React, TypeScript, Tailwind CSS
- Express, Prisma, PDFKit
- SendGrid, BullMQ, AWS S3
