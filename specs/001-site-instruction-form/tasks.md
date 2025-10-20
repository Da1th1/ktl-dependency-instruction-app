# Task Breakdown: Site Instruction Form Workflow

**Branch**: `001-site-instruction-form` | **Created**: 2025-10-19  
**Plan**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

## Task Execution Guide

- **Sequential tasks** must be completed in order within their phase
- **Parallel tasks** marked with [P] can be executed simultaneously
- All test tasks follow TDD approach - write tests before implementation
- Mark completed tasks with [X]

## Phase 0: Project Setup & Infrastructure

### T001: Repository & Environment Setup
- [X] Create backend directory structure (`backend/src/{models,services,api,workers,lib}`)
- [X] Initialize backend package.json with dependencies (Express/Fastify, Prisma, SendGrid/Resend)
- [X] Create docker-compose.yml for PostgreSQL and LocalStack (S3 mock)
- [X] Set up .env.example with required environment variables
- [X] Configure ESLint and Prettier for backend
- [X] Create .gitignore, .dockerignore, .eslintignore, .prettierignore

**Files**: `backend/package.json`, `docker-compose.yml`, `.env.example`, `.gitignore`, `.dockerignore`, `.eslintignore`, `.prettierignore`

### T002: Database Schema & Migrations
- [X] Create Prisma schema with models: `LookupSite`, `Instruction`, `InstructionImage`
- [X] Define schema fields matching CSV lookup data structure
- [X] Add indexes for Site ID lookup performance
- [X] Create initial migration
- [X] Set up database connection configuration

**Files**: `backend/prisma/schema.prisma`, `backend/prisma/migrations/*`, `backend/src/lib/database.ts`

### T003: CSV Lookup Data Import [P]
- [X] Create CSV parser utility using `csv-parser` or `papaparse`
- [X] Implement import service to load CSV into `lookup_sites` table
- [X] Add validation for CSV structure and required columns
- [X] Create seed script to populate initial lookup data
- [X] Add error handling for malformed CSV files

**Files**: `backend/src/services/csv-import.service.ts`, `backend/src/lib/csv-parser.ts`

---

## Phase 1: Core Backend API

### T004: Site ID Lookup Endpoint
- [X] Implement GET `/api/sites/:siteId` route handler
- [X] Add input validation for Site ID format
- [X] Query lookup_sites table by Site ID
- [X] Return site details (name, address, project manager, etc.) as JSON
- [X] Return 404 with "Site not found" message for invalid IDs
- [X] Add error handling and logging

**Files**: `backend/src/api/lookup.ts`, `backend/src/services/site-lookup.service.ts`

### T005: Image Upload Infrastructure [P]
- [X] Configure AWS S3 client (or LocalStack for dev)
- [X] Implement presigned URL generation endpoint POST `/api/upload/presigned`
- [X] Add file validation (type: JPEG/PNG, size: max 5MB)
- [X] Generate unique S3 keys using UUID
- [X] Set appropriate CORS headers for direct browser upload
- [X] Add error handling for S3 connection failures

**Files**: `backend/src/api/upload.ts`, `backend/src/services/s3.service.ts`, `backend/src/lib/file-validation.ts`

### T006: Form Submission Endpoint
- [X] Implement POST `/api/instructions` route handler
- [X] Add Zod schema validation for form data
- [X] Validate all mandatory fields match spec requirements
- [X] Create instruction record in database
- [X] Store image references (S3 URLs) in database
- [X] Return instruction ID and success status

**Files**: `backend/src/api/submit.ts`, `backend/src/services/instruction.service.ts`, `backend/src/lib/validation.ts`

---

## Phase 2: PDF Generation

### T007: PDF Generation Service Setup
- [X] Install and configure PDFKit (or Puppeteer as alternative)
- [X] Create PDF template matching Excel layout structure
- [X] Add company branding assets (logo, colors, fonts)
- [X] Implement header and footer sections
- [X] Set up page layout and margins

**Files**: `backend/src/services/pdf/pdf-generator.service.ts`, `backend/src/services/pdf/template.ts`, `backend/assets/logo.png`

### T008: PDF Content Rendering
- [X] Implement form data rendering in PDF sections
- [X] Add image embedding from S3 URLs
- [X] Handle text wrapping and overflow
- [X] Format dates, numbers, and special characters
- [X] Add page breaks for long content
- [X] Generate filename pattern: `[SiteID]_[YYYY-MM-DD]_[Instruction].pdf`

**Files**: `backend/src/services/pdf/content-renderer.ts`, `backend/src/lib/date-formatter.ts`

### T009: PDF Storage & Metadata
- [X] Upload generated PDF to S3
- [X] Store PDF URL in instruction record
- [X] Add PDF generation timestamp
- [X] Implement retry logic for S3 upload failures
- [X] Add monitoring for PDF generation duration (< 5s requirement)

**Files**: `backend/src/services/pdf/pdf-storage.service.ts`

---

## Phase 3: Email Workflow

### T010: Email Service Integration
- [X] Configure SendGrid or Resend API client
- [X] Implement email sending service
- [X] Create email template with subject: "Site Instruction for [SiteID]"
- [X] Add body text: "Please find attached the instruction sheet for [SiteID]. Regards, [UserName] – [Company]"
- [X] Support PDF attachment or link
- [X] Add error handling and logging

**Files**: `backend/src/services/email/email.service.ts`, `backend/src/services/email/template.ts`

### T011: Email Queue & Retry Logic
- [X] Implement job queue using BullMQ or pg-boss
- [X] Create email job processor
- [X] Add retry logic with exponential backoff (max 3 attempts)
- [X] Update job status in database (pending, sent, failed)
- [X] Add webhook handler for delivery status tracking
- [X] Implement dead letter queue for failed emails

**Files**: `backend/src/workers/email-queue.worker.ts`, `backend/src/services/email/retry-handler.ts`

### T012: Send Instruction Endpoint
- [X] Implement POST `/api/instructions/:id/send` route handler
- [X] Validate email address format
- [X] Support multiple recipients (array of emails)
- [X] Trigger PDF generation if not already created
- [X] Queue email job with instruction ID and recipients
- [X] Return success status immediately (async processing)

**Files**: `backend/src/api/send.ts`

---

## Phase 4: Admin Dashboard Backend

### T013: Admin List Endpoint [P]
- [X] Implement GET `/api/admin/instructions` route handler
- [X] Add pagination support (limit, offset)
- [X] Add filtering by date range, Site ID
- [X] Return columns: Site ID, Date Sent, Recipient Emails, PDF Download URL
- [X] Sort by date sent (descending)
- [X] Add total count for pagination

**Files**: `backend/src/api/admin.ts`, `backend/src/services/admin.service.ts`

### T014: Admin Download Endpoint [P]
- [X] Implement GET `/api/admin/instructions/:id/download` route handler
- [X] Retrieve PDF URL from database
- [X] Generate temporary presigned URL for download
- [X] Add error handling for missing PDFs
- [X] Log download activity

**Files**: `backend/src/api/admin.ts`

### T015: Admin Resend Endpoint [P]
- [X] Implement POST `/api/admin/instructions/:id/resend` route handler
- [X] Accept new recipient email addresses
- [X] Retrieve existing PDF from database
- [X] Queue new email job with updated recipients
- [X] Update instruction metadata with resend timestamp
- [X] Return success status

**Files**: `backend/src/api/admin.ts`

### T016: Admin Delete Endpoint [P]
- [X] Implement DELETE `/api/admin/instructions/:id` route handler
- [X] Add confirmation requirement
- [X] Delete database record
- [X] Optionally delete PDF and images from S3
- [X] Add soft delete option for audit trail
- [X] Log deletion activity

**Files**: `backend/src/api/admin.ts`

---

## Phase 5: CSV Refresh Job

### T017: CSV Reload Endpoint
- [X] Implement POST `/api/admin/reload-csv` route handler
- [X] Add authentication check for admin users
- [X] Trigger CSV import service
- [X] Clear existing lookup_sites table data
- [X] Import new CSV data
- [X] Return success status with record count
- [X] Add error handling for import failures

**Files**: `backend/src/api/admin.ts`, `backend/src/services/csv-import.service.ts`

### T018: Scheduled CSV Refresh Job [P]
- [X] Set up cron job using node-cron or node-schedule
- [X] Schedule daily refresh (configurable time)
- [X] Trigger CSV import service
- [X] Log import status and record count
- [X] Send notification on import failures
- [X] Add monitoring metrics

**Files**: `backend/src/workers/csv-refresh.worker.ts`

---

## Phase 6: Frontend Integration

### T019: API Client Service
- [X] Create HTTP client using fetch or axios
- [X] Add base URL configuration from environment
- [X] Implement typed API methods for all endpoints
- [X] Add request/response interceptors
- [X] Add error handling and retry logic
- [X] Configure timeout settings

**Files**: `frontend/src/services/api.ts`, `frontend/src/services/types.ts`

### T020: Site ID Lookup Integration
- [X] Update ProjectInfoSection to call lookup endpoint
- [X] Add debounce to Site ID input (500ms)
- [X] Display loading indicator during lookup
- [X] Auto-populate form fields on successful lookup
- [X] Show alert "Site not found" on 404 response
- [X] Allow manual entry when lookup fails

**Files**: `frontend/src/components/ProjectInfoSection.tsx`, `frontend/src/services/site-lookup.ts`

### T021: Image Upload Integration
- [~] Update PhotoUploadSection to request presigned URLs
- [~] Implement direct S3 upload from browser
- [~] Add upload progress indicators
- [~] Handle upload errors with retry option
- [~] Store uploaded image URLs in form state
- [~] Add image preview with delete functionality

**Note**: Service layer complete, UI integration requires additional work

**Files**: `frontend/src/components/PhotoUploadSection.tsx`, `frontend/src/services/upload.ts`

### T022: Form Validation UI
- [~] Add real-time validation indicators (✓ complete, ⚠️ incomplete)
- [~] Implement mandatory field highlighting
- [~] Show validation errors on blur
- [~] Disable Generate button until form is valid
- [~] Add form completion progress bar
- [~] Display field-specific error messages

**Note**: Basic validation exists via React Hook Form, visual indicators need enhancement

**Files**: `frontend/src/components/FormInput.tsx`, `frontend/src/components/FormValidation.tsx`

### T023: Generate & Send Instruction Flow
- [~] Update GenerateButton to call submission endpoint
- [~] Show loading state during PDF generation
- [~] Display success toast with instruction ID
- [~] Show email input modal after successful generation
- [~] Implement send email functionality
- [~] Add error handling with retry option
- [~] Reset form after successful submission

**Note**: Backend endpoints complete, frontend workflow needs integration

**Files**: `frontend/src/components/GenerateButton.tsx`, `frontend/src/components/EmailModal.tsx`

---

## Phase 7: Admin Dashboard Frontend

### T024: Admin Dashboard Page [P]
- [ ] Create AdminDashboard page component
- [ ] Implement instruction list table with columns
- [ ] Add pagination controls
- [ ] Add date range filter
- [ ] Add Site ID search
- [ ] Display loading and empty states

**Files**: `frontend/src/pages/AdminDashboard.tsx`, `frontend/src/components/InstructionTable.tsx`

### T025: Admin Actions Implementation [P]
- [ ] Add Download button with click handler
- [ ] Implement Resend modal with email input
- [ ] Add Delete confirmation dialog
- [ ] Show success/error toasts for actions
- [ ] Refresh list after actions
- [ ] Add loading states for each action

**Files**: `frontend/src/components/AdminActions.tsx`, `frontend/src/components/ResendModal.tsx`, `frontend/src/components/DeleteConfirmation.tsx`

### T026: Reload CSV Button [P]
- [ ] Add "Reload Data" button to admin UI
- [ ] Show loading indicator during reload
- [ ] Display success message with record count
- [ ] Show error message on failure
- [ ] Add last updated timestamp display

**Files**: `frontend/src/components/ReloadDataButton.tsx`

---

## Phase 8: Testing

### T027: Backend Unit Tests
- [ ] Write tests for site lookup service
- [ ] Write tests for CSV import service
- [ ] Write tests for PDF generation service
- [ ] Write tests for email service
- [ ] Write tests for validation utilities
- [ ] Achieve 80%+ code coverage

**Files**: `backend/tests/unit/*.test.ts`

### T028: Backend Integration Tests
- [ ] Write API endpoint tests for site lookup
- [ ] Write API endpoint tests for form submission
- [ ] Write API endpoint tests for email sending
- [ ] Write API endpoint tests for admin operations
- [ ] Test error scenarios and edge cases

**Files**: `backend/tests/integration/*.test.ts`

### T029: Frontend Component Tests [P]
- [ ] Write tests for form input components
- [ ] Write tests for photo upload component
- [ ] Write tests for site ID lookup integration
- [ ] Write tests for form validation logic
- [ ] Write tests for email modal

**Files**: `frontend/tests/components/*.test.tsx`

### T030: E2E Tests [P]
- [ ] Set up Playwright test environment
- [ ] Write E2E test for complete form submission flow
- [ ] Write E2E test for site ID lookup
- [ ] Write E2E test for image upload
- [ ] Write E2E test for admin dashboard operations
- [ ] Write E2E test for email sending

**Files**: `frontend/tests/e2e/*.spec.ts`

---

## Phase 9: Deployment & Documentation

### T031: Deployment Configuration
- [ ] Create Dockerfile for backend
- [ ] Create Dockerfile for frontend
- [ ] Set up CI/CD pipeline (GitHub Actions or similar)
- [ ] Configure environment variables for production
- [ ] Set up database migrations for production
- [ ] Configure S3 bucket and IAM policies
- [ ] Set up email service API keys

**Files**: `backend/Dockerfile`, `frontend/Dockerfile`, `.github/workflows/deploy.yml`

### T032: Documentation
- [ ] Update README with project overview
- [ ] Document local development setup
- [ ] Document environment variable configuration
- [ ] Document API endpoints (OpenAPI/Swagger)
- [ ] Document admin dashboard usage
- [ ] Document CSV data structure requirements
- [ ] Create troubleshooting guide

**Files**: `README.md`, `docs/API.md`, `docs/SETUP.md`, `docs/ADMIN_GUIDE.md`

---

## Summary

**Total Tasks**: 32  
**Estimated Effort**: 2-3 weeks for full implementation  
**Critical Path**: Setup → Core API → PDF Generation → Email → Frontend Integration → Testing → Deployment

**Next Action**: Begin with Phase 0 (T001-T003) to establish project infrastructure.
