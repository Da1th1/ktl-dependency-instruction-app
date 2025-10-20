# Implementation Plan: Site Instruction Form Workflow

**Branch**: `001-site-instruction-form` | **Date**: 2025-10-19 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from technical implementation plan

## Summary

This feature implements a comprehensive site instruction form system that enables users to create, generate, and distribute dependency instructions. The system includes:
- Site ID lookup functionality via CSV data source
- Form with auto-population of site details
- Image upload support (up to 3 site photos)
- PDF generation with embedded form data and images
- Email distribution to specified recipients
- Admin dashboard for managing past instructions

**Technical Approach**: React/TypeScript frontend with Node.js backend, PostgreSQL for metadata storage, S3 for file storage, and SendGrid/Resend for email delivery.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+ (backend), React 18+ (frontend)  
**Primary Dependencies**: 
- Frontend: React, React Query/Zustand, Tailwind CSS, React Hook Form
- Backend: Express.js or Fastify, Puppeteer or PDFKit (PDF generation), SendGrid/Resend (email)
**Storage**: PostgreSQL (or Supabase) for metadata and CSV lookup data; AWS S3 (or compatible) for images and PDFs  
**Testing**: Vitest for unit/integration tests, Playwright for E2E tests  
**Target Platform**: Web application (desktop + tablet responsive, browser-based)  
**Project Type**: Web (frontend + backend)  
**Performance Goals**: 
- PDF generation: < 5 seconds
- Form load time: < 2 seconds on 3G
- CSV lookup query: < 500ms
- Support hundreds of submissions per day
**Constraints**: 
- Images: max 3 per submission, 5MB each
- PDF must include form data + image references
- Email delivery with retry logic (up to 3 attempts)
- Must handle concurrent uploads gracefully
**Scale/Scope**: 
- Thousands of sites in lookup table
- Hundreds of instructions generated daily
- Multiple concurrent users
- Simple authentication (internal users only, token/SSO for future)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ **Principle I: Component-First Architecture**
- Form will be built as reusable React components with clear props interfaces
- Self-contained components with Tailwind styling
- TypeScript types for all component props
- WCAG 2.1 AA compliance for all interactive elements

### ✅ **Principle II: Form Data Integrity**
- Client-side validation using React Hook Form
- Server-side validation for all submitted data
- TypeScript interfaces for all form data structures
- PDF export as structured output format

### ✅ **Principle III: Progressive Enhancement**
- Clear feedback for all user actions (loading states, success/error messages)
- Keyboard navigation support throughout form
- Error handling for network failures
- Local storage fallback for draft form data

### ✅ **Principle IV: Mobile-First Responsive Design**
- Mobile-first approach (320px+) scaling to desktop/tablet
- Tailwind responsive utilities for adaptive layouts
- Touch-friendly targets (44×44px minimum)
- Relative units (rem, em) for all spacing

### ✅ **Principle V: Photo Upload Excellence**
- Support for up to 3 site photos with drag-and-drop
- File type (JPEG, PNG) and size (5MB) validation
- Preview thumbnails with delete/replace options
- Client-side image optimization before upload
- S3 presigned URLs for secure upload
- Retry mechanisms for failed uploads

**Gate Status**: ✅ **PASSED** - All constitutional principles will be followed in implementation.

---

### Post-Design Constitution Re-Check (Phase 1 Complete)

**Re-evaluated**: 2025-10-19 after completion of research.md, data-model.md, contracts/, and quickstart.md

#### ✅ **Principle I: Component-First Architecture** - CONFIRMED
- **Evidence**: 
  - Planned components in `frontend/src/components/` (FormInput, FormSelect, PhotoUpload, etc.)
  - TypeScript interfaces defined in `contracts/types.ts`
  - Clear separation of reusable UI components from page components
  - All components will use Tailwind CSS for styling

#### ✅ **Principle II: Form Data Integrity** - CONFIRMED
- **Evidence**:
  - Client-side validation via React Hook Form with Zod schemas
  - Server-side validation in `contracts/types.ts` (validation helpers)
  - TypeScript types for all form data structures in `FormData` interface
  - Prisma schema ensures database-level data integrity
  - PDF export as structured output format

#### ✅ **Principle III: Progressive Enhancement** - CONFIRMED
- **Evidence**:
  - Loading states for all async operations (API calls, PDF generation, uploads)
  - Error handling defined in OpenAPI spec (Error, ValidationError types)
  - Local storage persistence for form drafts (FormDraft type in types.ts)
  - Keyboard navigation support through semantic HTML and accessible components

#### ✅ **Principle IV: Mobile-First Responsive Design** - CONFIRMED
- **Evidence**:
  - Tailwind CSS selected as styling framework (mobile-first by default)
  - Touch-friendly file upload interface planned (PhotoUploadSection component)
  - Responsive breakpoints will be implemented using Tailwind utilities
  - Performance targets set (< 2 seconds load time on 3G)

#### ✅ **Principle V: Photo Upload Excellence** - CONFIRMED
- **Evidence**:
  - Presigned URL upload flow defined in OpenAPI (`/upload/presigned-url`)
  - Client-side compression via `browser-image-compression` (research.md)
  - File validation: JPEG/PNG, max 5MB, max 3 images (types.ts constants)
  - S3 storage with retry mechanisms (data-model.md: InstructionImage entity)
  - Preview and delete/replace functionality planned

**Final Gate Status**: ✅ **PASSED** - All constitutional principles are satisfied in the design artifacts. Ready for Phase 2 (task generation).

## Project Structure

### Documentation (this feature)

```
specs/001-site-instruction-form/
├── plan.md              # This file
├── research.md          # Phase 0 output - technology research and decisions
├── data-model.md        # Phase 1 output - database schema and entities
├── quickstart.md        # Phase 1 output - setup and deployment guide
├── contracts/           # Phase 1 output - API contracts
│   ├── openapi.yaml     # REST API specification
│   └── types.ts         # Shared TypeScript types
└── tasks.md             # Phase 2 output (NOT created by /speckit.plan)
```

### Source Code (repository root)

```
# Web application structure (frontend + backend)
backend/
├── src/
│   ├── models/          # Database models (Prisma/TypeORM schemas)
│   ├── services/        # Business logic (PDF generation, email, CSV import)
│   ├── api/            # Express/Fastify route handlers
│   │   ├── lookup.ts   # Site ID lookup endpoint
│   │   ├── submit.ts   # Form submission endpoint
│   │   ├── admin.ts    # Admin dashboard endpoints
│   │   └── upload.ts   # Image upload presigned URL endpoint
│   ├── workers/        # Background jobs (CSV refresh, email queue)
│   ├── lib/            # Utilities (validation, file handling)
│   └── index.ts        # Application entry point
├── prisma/             # Database migrations and schema
├── tests/
│   ├── integration/    # API endpoint tests
│   └── unit/          # Service and utility tests
└── package.json

frontend/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── FormInput.tsx
│   │   ├── FormSelect.tsx
│   │   ├── PhotoUpload.tsx
│   │   ├── SiteIdLookup.tsx
│   │   └── GenerateButton.tsx
│   ├── pages/         # Page-level components
│   │   ├── InstructionForm.tsx
│   │   └── AdminDashboard.tsx
│   ├── services/      # API client, state management
│   │   ├── api.ts     # HTTP client wrapper
│   │   └── stores/    # Zustand stores or React Query config
│   ├── types/         # TypeScript interfaces
│   │   └── form.ts    # Form data types
│   └── main.tsx       # Application entry point
├── tests/
│   ├── e2e/          # Playwright tests
│   └── components/   # Component unit tests
└── package.json

# Shared configuration
.env                   # Environment variables
docker-compose.yml     # Local development setup (PostgreSQL, S3 mock)
README.md             # Project overview
```

**Structure Decision**: Web application architecture selected due to clear frontend/backend separation. Frontend handles user interaction and form state, backend manages business logic (PDF generation, CSV lookup, email sending) and data persistence.

## Data Flow Architecture

### User Journey: Create Site Instruction

1. **Form Access** → User navigates to frontend form page
2. **Site Lookup** → User enters Site ID → Frontend calls `/api/lookup/:siteId`
3. **Backend Lookup** → Backend queries `lookup_data` table (loaded from CSV)
4. **Auto-populate** → Backend returns site details → Frontend populates form fields
5. **Form Completion** → User fills remaining fields and uploads images
6. **Image Upload** → Frontend requests presigned URLs → Uploads to S3 directly
7. **Form Submit** → User clicks "Generate Instruction" → Frontend calls `/api/submit`
8. **Backend Processing**:
   - Validates form data
   - Generates PDF using Puppeteer/PDFKit with form data + S3 image URLs
   - Stores PDF in S3
   - Saves metadata record (SiteID, timestamp, recipients, PDF URL) in PostgreSQL
   - Queues email job with PDF attachment/link
9. **Email Delivery** → Background worker sends via SendGrid/Resend with retry logic
10. **Confirmation** → User sees success message with instruction ID

### Data Sources

- **CSV Lookup Table**: Refreshed via scheduled cron job or manual admin trigger
- **Form Metadata**: Stored in PostgreSQL with audit trail
- **Files**: Stored in S3 (images + generated PDFs)

## Integration Points

### External Services

1. **AWS S3 (or compatible)**:
   - Presigned URL generation for direct browser uploads
   - PDF storage and retrieval
   - Image optimization pipeline (optional)

2. **SendGrid/Resend API**:
   - Email sending with attachments
   - Webhook for delivery status tracking
   - API key management via environment variables

3. **PostgreSQL Database**:
   - Metadata persistence
   - CSV lookup data (materialized table)
   - Admin dashboard queries

### Background Jobs

1. **CSV Refresh Job**:
   - Scheduled via cron or AWS EventBridge
   - Fetches updated CSV from source
   - Truncates/replaces `lookup_data` table
   - Logs import success/failure

2. **Email Queue Worker**:
   - Processes pending email jobs
   - Implements retry logic (exponential backoff, max 3 attempts)
   - Updates job status in database

## Security Considerations

1. **Authentication**: 
   - MVP: Simple token-based auth for internal users
   - Future: SSO integration (Okta, Auth0)

2. **File Upload Security**:
   - Client-side file type and size validation
   - Server-side validation of presigned URL requests
   - S3 bucket policies to restrict access
   - Image scanning for malware (optional)

3. **API Security**:
   - Rate limiting on all endpoints
   - CORS configuration for frontend domain only
   - Input validation using Zod or similar
   - SQL injection prevention (Prisma/TypeORM parameterized queries)

4. **Secrets Management**:
   - Environment variables for API keys (never committed)
   - AWS Secrets Manager for production (recommended)

## Risk Mitigation

### Risk 1: CSV Lookup Table Becomes Stale
**Impact**: Users receive outdated site information  
**Mitigation**: 
- Scheduled job runs daily (configurable)
- Admin UI "Reload Data" button for immediate refresh
- Last-updated timestamp displayed to users
- Alert/notification on import failures

### Risk 2: PDF Generation Fails or Times Out
**Impact**: Users cannot complete instruction submission  
**Mitigation**:
- Use lightweight PDF library (PDFKit preferred over Puppeteer for performance)
- Set timeout threshold (10 seconds max)
- Isolate PDF generation in separate worker process or Lambda function
- Retry mechanism for transient failures
- Monitor PDF generation latency metrics

### Risk 3: Email Delivery Fails
**Impact**: Recipients don't receive critical instructions  
**Mitigation**:
- Queue-based email system with retry logic
- Validate email addresses client-side and server-side
- Log all email attempts with status
- Admin dashboard shows failed emails with manual retry option
- Webhook integration for delivery status tracking

### Risk 4: Concurrent Upload Handling
**Impact**: Race conditions or file overwrites  
**Mitigation**:
- Generate unique S3 keys (UUID-based) for each upload
- Atomic database transactions for metadata writes
- Optimistic locking for concurrent edits
- Clear user feedback during upload progress

### Risk 5: Storage Costs
**Impact**: High S3 costs from accumulated images/PDFs  
**Mitigation**:
- S3 lifecycle policies to archive old files to Glacier
- Image compression before upload
- Periodic cleanup of orphaned files
- Cost monitoring and alerts

## Complexity Tracking

*No constitutional violations - no entries required.*

---

## Phase 0: Research (Next Steps)

The following research tasks will be completed to resolve technical decisions:

1. **PDF Generation Library Selection**: Compare Puppeteer vs PDFKit vs pdfmake
2. **Email Service Selection**: Evaluate SendGrid vs Resend API capabilities, pricing, webhook support
3. **CSV Import Strategy**: Determine optimal approach for large CSV files (streaming vs batch)
4. **Image Optimization**: Research client-side compression libraries (browser-image-compression vs canvas API)
5. **State Management**: Evaluate React Query vs Zustand for form state and API caching
6. **Database ORM**: Choose between Prisma, TypeORM, or Drizzle for PostgreSQL

Output: `research.md` with detailed analysis and final decisions for each area.
