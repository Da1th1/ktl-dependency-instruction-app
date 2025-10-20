# Data Model: Site Instruction Form

**Date**: 2025-10-19  
**Database**: PostgreSQL  
**ORM**: Prisma  
**Version**: 1.0

---

## Overview

This document defines the database schema for the site instruction form system. The data model supports:
- Site lookup data imported from CSV
- Instruction metadata and submission tracking
- Email delivery status and retry management
- Image upload tracking
- Admin audit trail

---

## Entity Relationship Diagram

```
┌─────────────────┐
│   SiteLookup    │
│  (CSV import)   │
└─────────────────┘
        │
        │ referenced by
        ▼
┌─────────────────┐       ┌──────────────────┐
│  Instruction    │◄──────┤ InstructionImage │
│  (submission)   │       │  (uploaded photos)│
└─────────────────┘       └──────────────────┘
        │
        │ tracked by
        ▼
┌─────────────────┐
│  EmailDelivery  │
│  (send status)  │
└─────────────────┘
```

---

## Schema Definition (Prisma)

### File: `backend/prisma/schema.prisma`

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ===================================================================
// Site Lookup Table (populated from CSV)
// ===================================================================

model SiteLookup {
  id              String   @id @default(uuid())
  
  // CSV fields
  siteId          String   @unique @db.VarChar(50)
  siteName        String   @db.VarChar(255)
  location        String   @db.VarChar(500)
  region          String   @db.VarChar(100)
  siteType        String?  @db.VarChar(100)
  primaryContact  String?  @db.VarChar(255)
  contactEmail    String?  @db.VarChar(255)
  
  // Additional structured data from CSV (flexible JSON field)
  metadata        Json?
  
  // Timestamps
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Last CSV import batch ID (for tracking refreshes)
  importBatchId   String?  @db.VarChar(50)
  
  @@index([siteId], name: "idx_site_id")
  @@index([region], name: "idx_region")
  @@map("site_lookup")
}

// ===================================================================
// CSV Import Log (tracks refresh operations)
// ===================================================================

model CsvImportLog {
  id              String   @id @default(uuid())
  
  batchId         String   @unique @db.VarChar(50)
  fileName        String   @db.VarChar(255)
  rowsImported    Int
  rowsFailed      Int      @default(0)
  status          ImportStatus
  
  // Error tracking
  errorMessage    String?  @db.Text
  errorDetails    Json?
  
  // Timestamps
  startedAt       DateTime @default(now())
  completedAt     DateTime?
  
  @@index([status], name: "idx_import_status")
  @@index([startedAt], name: "idx_import_date")
  @@map("csv_import_log")
}

enum ImportStatus {
  IN_PROGRESS
  COMPLETED
  FAILED
  PARTIAL
}

// ===================================================================
// Site Instruction (main submission entity)
// ===================================================================

model Instruction {
  id              String   @id @default(uuid())
  
  // Site reference
  siteId          String   @db.VarChar(50)
  siteName        String   @db.VarChar(255)
  
  // Form data (stored as JSON for flexibility)
  formData        Json
  
  // Submitter information
  submittedBy     String   @db.VarChar(255)
  submitterEmail  String   @db.VarChar(255)
  
  // PDF generation
  pdfUrl          String?  @db.VarChar(500)
  pdfGeneratedAt  DateTime?
  pdfStatus       PdfStatus @default(PENDING)
  
  // Email recipients (array of email addresses)
  recipients      String[]
  
  // Additional notes
  notes           String?  @db.Text
  
  // Timestamps
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Relationships
  images          InstructionImage[]
  emailDeliveries EmailDelivery[]
  
  @@index([siteId], name: "idx_instruction_site")
  @@index([submittedBy], name: "idx_instruction_submitter")
  @@index([createdAt], name: "idx_instruction_date")
  @@index([pdfStatus], name: "idx_pdf_status")
  @@map("instruction")
}

enum PdfStatus {
  PENDING
  GENERATING
  COMPLETED
  FAILED
}

// ===================================================================
// Instruction Images (uploaded site photos)
// ===================================================================

model InstructionImage {
  id              String   @id @default(uuid())
  
  instructionId   String
  instruction     Instruction @relation(fields: [instructionId], references: [id], onDelete: Cascade)
  
  // S3 storage
  s3Key           String   @db.VarChar(500)
  s3Url           String   @db.VarChar(500)
  
  // File metadata
  originalName    String   @db.VarChar(255)
  fileSize        Int      // bytes
  mimeType        String   @db.VarChar(50)
  width           Int?
  height          Int?
  
  // Upload tracking
  uploadedAt      DateTime @default(now())
  uploadedBy      String   @db.VarChar(255)
  
  // Display order (1, 2, 3)
  displayOrder    Int      @default(1)
  
  @@index([instructionId], name: "idx_image_instruction")
  @@map("instruction_image")
}

// ===================================================================
// Email Delivery (tracks email send attempts)
// ===================================================================

model EmailDelivery {
  id              String   @id @default(uuid())
  
  instructionId   String
  instruction     Instruction @relation(fields: [instructionId], references: [id], onDelete: Cascade)
  
  // Email details
  recipient       String   @db.VarChar(255)
  subject         String   @db.VarChar(500)
  
  // Status tracking
  status          EmailStatus @default(PENDING)
  attemptCount    Int      @default(0)
  maxAttempts     Int      @default(3)
  
  // External service tracking
  externalId      String?  @db.VarChar(255) // Resend/SendGrid message ID
  
  // Error tracking
  lastError       String?  @db.Text
  errorDetails    Json?
  
  // Delivery tracking
  sentAt          DateTime?
  deliveredAt     DateTime?
  openedAt        DateTime?
  
  // Timestamps
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Next retry time (for exponential backoff)
  nextRetryAt     DateTime?
  
  @@index([instructionId], name: "idx_email_instruction")
  @@index([status], name: "idx_email_status")
  @@index([nextRetryAt], name: "idx_email_retry")
  @@map("email_delivery")
}

enum EmailStatus {
  PENDING
  SENDING
  SENT
  DELIVERED
  FAILED
  BOUNCED
}

// ===================================================================
// User/Authentication (placeholder for future)
// ===================================================================

model User {
  id              String   @id @default(uuid())
  
  email           String   @unique @db.VarChar(255)
  name            String   @db.VarChar(255)
  role            UserRole @default(USER)
  
  // Simple token auth for MVP
  apiToken        String?  @unique @db.VarChar(255)
  
  // Audit
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  lastLoginAt     DateTime?
  
  @@index([email], name: "idx_user_email")
  @@map("user")
}

enum UserRole {
  USER
  ADMIN
}
```

---

## Field Descriptions

### SiteLookup

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `siteId` | String | Unique site identifier from CSV | Required, unique |
| `siteName` | String | Full site name | Required |
| `location` | String | Physical address or location | Required |
| `region` | String | Geographic region/zone | Required |
| `siteType` | String | Classification (e.g., "Tower", "Facility") | Optional |
| `primaryContact` | String | On-site contact person | Optional |
| `contactEmail` | String | Contact email address | Optional, email format |
| `metadata` | JSON | Additional CSV fields (flexible schema) | Optional |
| `importBatchId` | String | Tracks which CSV import batch | Auto-set |

### Instruction

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `siteId` | String | Reference to site (not FK to allow orphans) | Required |
| `siteName` | String | Cached site name for display | Required |
| `formData` | JSON | Complete form submission (all fields) | Required |
| `submittedBy` | String | User who submitted the form | Required |
| `submitterEmail` | String | Submitter's email | Required, email format |
| `pdfUrl` | String | S3 URL to generated PDF | Auto-generated |
| `pdfStatus` | Enum | PDF generation status | Auto-managed |
| `recipients` | String[] | Email addresses for distribution | Required, min 1 |
| `notes` | String | Additional comments | Optional |

**Form Data JSON Structure** (example):
```json
{
  "projectInfo": {
    "projectName": "Main Street Tower Upgrade",
    "projectNumber": "PRJ-2025-001",
    "contractor": "ABC Construction"
  },
  "scheduleInfo": {
    "startDate": "2025-11-01",
    "endDate": "2025-12-15",
    "expectedDuration": "6 weeks"
  },
  "technicalInfo": {
    "workType": "Equipment Installation",
    "equipmentType": "Antenna Array",
    "powerRequirements": "240V, 30A"
  },
  "dependencyDetails": {
    "dependencies": ["Power upgrade", "Access road repair"],
    "criticalPath": true,
    "blockingIssues": "Pending permit approval"
  },
  "additionalNotes": "Weather-dependent schedule"
}
```

### InstructionImage

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `instructionId` | UUID | Foreign key to Instruction | Required |
| `s3Key` | String | S3 object key (full path) | Required |
| `s3Url` | String | Public/presigned URL for access | Required |
| `originalName` | String | Original filename from upload | Required |
| `fileSize` | Int | File size in bytes | Required, max 5MB |
| `mimeType` | String | MIME type (image/jpeg, image/png) | Required |
| `width` | Int | Image width in pixels | Optional |
| `height` | Int | Image height in pixels | Optional |
| `displayOrder` | Int | Sort order (1, 2, 3) | 1-3 |

### EmailDelivery

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `instructionId` | UUID | Foreign key to Instruction | Required |
| `recipient` | String | Recipient email address | Required, email format |
| `status` | Enum | Current delivery status | Auto-managed |
| `attemptCount` | Int | Number of send attempts | Auto-incremented |
| `maxAttempts` | Int | Maximum retry attempts | Default 3 |
| `externalId` | String | Resend/SendGrid message ID | Set by service |
| `lastError` | String | Last error message | Set on failure |
| `nextRetryAt` | DateTime | Scheduled retry time | Calculated |

---

## Indexes

### Performance Indexes

| Table | Index | Fields | Purpose |
|-------|-------|--------|---------|
| `site_lookup` | `idx_site_id` | `siteId` | Fast lookup by site ID |
| `site_lookup` | `idx_region` | `region` | Admin filtering by region |
| `instruction` | `idx_instruction_site` | `siteId` | Filter instructions by site |
| `instruction` | `idx_instruction_submitter` | `submittedBy` | User activity tracking |
| `instruction` | `idx_instruction_date` | `createdAt` | Chronological sorting |
| `instruction` | `idx_pdf_status` | `pdfStatus` | Find pending PDF jobs |
| `instruction_image` | `idx_image_instruction` | `instructionId` | Load images for instruction |
| `email_delivery` | `idx_email_instruction` | `instructionId` | Email status for instruction |
| `email_delivery` | `idx_email_status` | `status` | Find failed/pending emails |
| `email_delivery` | `idx_email_retry` | `nextRetryAt` | Background worker query |

---

## Migrations

### Initial Migration

**File**: `backend/prisma/migrations/001_initial_schema/migration.sql`

Generated via:
```bash
npx prisma migrate dev --name initial_schema
```

### Seed Data

**File**: `backend/prisma/seed.ts`

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  await prisma.user.upsert({
    where: { email: 'admin@company.com' },
    update: {},
    create: {
      email: 'admin@company.com',
      name: 'Admin User',
      role: 'ADMIN',
      apiToken: 'dev-token-12345', // Change in production!
    },
  });
  
  // Seed sample site data
  await prisma.siteLookup.createMany({
    data: [
      {
        siteId: 'SITE-001',
        siteName: 'Downtown Tower A',
        location: '123 Main St, Portland, OR 97201',
        region: 'Northwest',
        siteType: 'Tower',
      },
      {
        siteId: 'SITE-002',
        siteName: 'Suburban Hub B',
        location: '456 Oak Ave, Eugene, OR 97401',
        region: 'Northwest',
        siteType: 'Facility',
      },
    ],
  });
  
  console.log('Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

---

## Validation Rules

### Application-Level Validation (Zod Schema)

```typescript
import { z } from 'zod';

export const SiteLookupSchema = z.object({
  siteId: z.string().min(1).max(50),
  siteName: z.string().min(1).max(255),
  location: z.string().min(1).max(500),
  region: z.string().min(1).max(100),
  siteType: z.string().max(100).optional(),
  primaryContact: z.string().max(255).optional(),
  contactEmail: z.string().email().max(255).optional(),
  metadata: z.record(z.any()).optional(),
});

export const InstructionCreateSchema = z.object({
  siteId: z.string().min(1),
  siteName: z.string().min(1),
  submittedBy: z.string().min(1),
  submitterEmail: z.string().email(),
  recipients: z.array(z.string().email()).min(1).max(10),
  formData: z.object({
    projectInfo: z.record(z.any()),
    scheduleInfo: z.record(z.any()),
    technicalInfo: z.record(z.any()),
    dependencyDetails: z.record(z.any()),
    additionalNotes: z.string().optional(),
  }),
  notes: z.string().max(5000).optional(),
});

export const ImageUploadSchema = z.object({
  originalName: z.string().min(1).max(255),
  fileSize: z.number().min(1).max(5 * 1024 * 1024), // 5MB
  mimeType: z.enum(['image/jpeg', 'image/png']),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
});
```

---

## Database Maintenance

### Cleanup Operations

1. **Archive Old Instructions** (older than 1 year):
   ```sql
   -- Move to archive table or delete
   DELETE FROM instruction 
   WHERE created_at < NOW() - INTERVAL '1 year';
   ```

2. **Purge Failed Email Logs** (older than 90 days):
   ```sql
   DELETE FROM email_delivery 
   WHERE status = 'FAILED' 
     AND created_at < NOW() - INTERVAL '90 days';
   ```

3. **Orphaned Image Cleanup**:
   ```typescript
   // Find S3 images not referenced in database
   const dbImages = await prisma.instructionImage.findMany({
     select: { s3Key: true },
   });
   // Compare with S3 bucket, delete orphans
   ```

### Performance Monitoring

```sql
-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Check index usage
SELECT
  schemaname,
  tablename,
  indexname,
  idx_scan AS index_scans
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY idx_scan DESC;
```

---

## Next Steps

1. **Generate Prisma Client**: Run `npx prisma generate`
2. **Run Migrations**: Run `npx prisma migrate dev`
3. **Seed Database**: Run `npx prisma db seed`
4. **Verify Schema**: Use Prisma Studio (`npx prisma studio`)

---

**Status**: ✅ Ready for implementation  
**Dependencies**: PostgreSQL database configured in `.env`

