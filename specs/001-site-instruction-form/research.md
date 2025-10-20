# Research & Technical Decisions: Site Instruction Form

**Date**: 2025-10-19  
**Purpose**: Resolve technical unknowns and establish implementation patterns for the site instruction form workflow

---

## 1. PDF Generation Library Selection

### Requirement
Generate PDFs containing form data, site information, and references to uploaded images within < 5 seconds per document.

### Options Evaluated

#### Option A: Puppeteer
- **Description**: Headless Chrome for rendering HTML to PDF
- **Pros**: 
  - High-fidelity rendering (CSS, images, complex layouts)
  - Easy to style with HTML/CSS
  - Good for complex designs
- **Cons**: 
  - Heavy (~300MB Chrome binaries)
  - Slower (2-4 seconds per PDF)
  - High memory usage (~150-200MB per instance)
  - Not suitable for serverless environments
- **Use Case**: Complex branded PDFs with rich layouts

#### Option B: PDFKit
- **Description**: Low-level PDF generation library for Node.js
- **Pros**: 
  - Lightweight (~5MB)
  - Fast (< 1 second per PDF)
  - Low memory footprint (~30MB)
  - Serverless-friendly
  - Programmatic control over PDF structure
- **Cons**: 
  - Requires manual layout coding
  - Limited styling capabilities
  - Steeper learning curve for complex designs
- **Use Case**: Structured forms with consistent layouts

#### Option C: pdfmake
- **Description**: Client and server-side PDF generation with declarative syntax
- **Pros**: 
  - Declarative document definition
  - Moderate complexity
  - Can run client-side (browser-based generation)
  - Good table support
- **Cons**: 
  - Limited styling flexibility
  - Moderate file size (~2MB)
  - Less active maintenance
- **Use Case**: Simple forms with tables and text

### Decision: **PDFKit**

**Rationale**: 
1. **Performance**: Meets < 5 second requirement with room to spare (< 1 sec typical)
2. **Scalability**: Low memory footprint enables concurrent PDF generation
3. **Cost**: Lightweight library works in serverless environments (AWS Lambda, Cloud Functions)
4. **Form Use Case**: Site instruction forms are structured documents (not complex marketing materials)

**Implementation Approach**:
- Create reusable PDF template functions for consistent styling
- Use PDFKit's table plugin for structured data sections
- Embed S3 image URLs as links rather than inline images (reduces PDF size)
- Add page header/footer with company branding

**Code Example**:
```typescript
import PDFDocument from 'pdfkit';

async function generateInstructionPDF(formData: FormData, imageUrls: string[]) {
  const doc = new PDFDocument({ margin: 50 });
  
  // Header
  doc.fontSize(20).text('Site Dependency Instruction', { align: 'center' });
  doc.moveDown();
  
  // Site Information
  doc.fontSize(14).text(`Site ID: ${formData.siteId}`);
  doc.fontSize(12).text(`Location: ${formData.location}`);
  
  // Form fields...
  
  // Image references
  imageUrls.forEach((url, idx) => {
    doc.text(`Photo ${idx + 1}: ${url}`, { link: url });
  });
  
  return doc;
}
```

---

## 2. Email Service Selection

### Requirement
Send PDF attachments to multiple recipients with retry logic and delivery tracking.

### Options Evaluated

#### Option A: SendGrid
- **Pricing**: Free tier 100 emails/day, $19.95/mo for 50k emails
- **Features**:
  - Robust API with detailed documentation
  - Webhook support for delivery status
  - Email validation API
  - Template engine for branded emails
  - Comprehensive analytics dashboard
- **Reliability**: 99.99% uptime SLA
- **Rate Limits**: 600 requests/second
- **Integration**: Official Node.js SDK

#### Option B: Resend
- **Pricing**: Free tier 100 emails/mo, $20/mo for 50k emails
- **Features**:
  - Modern developer-first API
  - React Email integration (JSX templates)
  - Webhook support
  - Simple API (fewer concepts than SendGrid)
  - Built-in email validation
- **Reliability**: 99.9% uptime (newer service)
- **Rate Limits**: 10 requests/second (free), 100/s (paid)
- **Integration**: Official Node.js SDK

#### Option C: AWS SES
- **Pricing**: $0.10 per 1,000 emails (very cheap)
- **Features**:
  - Native AWS integration
  - Reliable infrastructure
  - Bounce/complaint handling
  - ConfigurationSet for tracking
- **Cons**:
  - Requires AWS account setup
  - More complex API (requires AWS SDK)
  - Limited analytics (need CloudWatch)
  - "Sandbox" mode requires verification before production use
- **Integration**: AWS SDK for JavaScript

### Decision: **Resend**

**Rationale**:
1. **Developer Experience**: Modern, simple API reduces integration time
2. **Cost**: Competitive pricing with generous free tier for MVP
3. **React Integration**: If we decide to use React Email for branded templates, native support is a plus
4. **Webhook Support**: Delivery status tracking for admin dashboard
5. **Sufficient Scale**: 100/s rate limit more than adequate for "hundreds per day" requirement

**Fallback**: SendGrid if we need more advanced features (A/B testing, marketing campaigns)

**Implementation Approach**:
```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendInstruction(
  recipients: string[],
  pdfBuffer: Buffer,
  metadata: InstructionMetadata
) {
  await resend.emails.send({
    from: 'instructions@company.com',
    to: recipients,
    subject: `Site Instruction - ${metadata.siteId}`,
    html: `<p>Please find attached the dependency instruction for ${metadata.siteId}.</p>`,
    attachments: [
      {
        filename: `instruction-${metadata.siteId}-${Date.now()}.pdf`,
        content: pdfBuffer,
      },
    ],
  });
}
```

---

## 3. CSV Import Strategy

### Requirement
Import large CSV files (potentially thousands of rows) into PostgreSQL lookup table with minimal downtime.

### Options Evaluated

#### Option A: Streaming Parser
- **Library**: `csv-parse` with streaming API
- **Approach**: Read CSV in chunks, insert rows incrementally
- **Pros**: 
  - Memory efficient (no full file load)
  - Can handle arbitrarily large files
  - Progressive feedback
- **Cons**: 
  - More complex error handling
  - Slower for small/medium files
  - Requires transaction management

#### Option B: Batch Import
- **Library**: `csv-parse` with full parse, then batch INSERT
- **Approach**: Parse entire CSV, then INSERT in batches of 1000 rows
- **Pros**: 
  - Simple error handling (all-or-nothing)
  - Fast for small/medium files
  - Easy to validate before committing
- **Cons**: 
  - High memory usage for very large files
  - Longer wait for feedback

#### Option C: PostgreSQL COPY
- **Approach**: Upload CSV to temp location, use `COPY FROM` command
- **Pros**: 
  - Fastest method (native PostgreSQL)
  - Minimal application code
  - Built-in error reporting
- **Cons**: 
  - Requires file system access or S3 integration
  - Less control over validation/transformation
  - Security considerations (file access)

### Decision: **Batch Import (Option B)**

**Rationale**:
1. **Expected Scale**: "Thousands of rows" is manageable in memory (~10MB for 10k rows)
2. **Simplicity**: Easier to implement and maintain than streaming
3. **Validation**: Can validate entire dataset before committing (data integrity)
4. **Performance**: Fast enough for daily refresh (< 30 seconds for 10k rows)

**Upgrade Path**: If CSV grows beyond 100k rows, migrate to streaming or COPY command

**Implementation Approach**:
```typescript
import { parse } from 'csv-parse/sync';
import fs from 'fs/promises';

async function refreshLookupData(csvPath: string) {
  const csvContent = await fs.readFile(csvPath, 'utf-8');
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });
  
  // Validate records
  const validated = records.map(validateSiteRecord);
  
  // Atomic replace in transaction
  await db.transaction(async (trx) => {
    await trx('lookup_data').truncate();
    await trx('lookup_data').insert(validated).batchInsert(1000);
  });
  
  console.log(`Imported ${validated.length} site records`);
}
```

---

## 4. Image Optimization

### Requirement
Compress images client-side before upload to reduce bandwidth and storage costs (5MB max per image).

### Options Evaluated

#### Option A: browser-image-compression
- **Package**: `browser-image-compression`
- **Features**:
  - Automatic format conversion
  - Configurable quality and size limits
  - Maintains EXIF data (optional)
  - Progress callbacks
- **Size**: ~20KB gzipped
- **Browser Support**: All modern browsers
- **Pros**: Simple API, good defaults
- **Cons**: Less control over compression algorithm

#### Option B: Canvas API (native)
- **Approach**: Load image in canvas, export with compression
- **Features**:
  - Native browser support (no library)
  - Full control over quality
  - Can apply transformations (resize, crop)
- **Pros**: Zero dependencies, works everywhere
- **Cons**: More code to write, manual format handling

#### Option C: Sharp (server-side)
- **Library**: `sharp` (Node.js)
- **Approach**: Optimize images server-side after upload
- **Pros**: More powerful, supports all formats
- **Cons**: 
  - Wastes bandwidth (upload full size first)
  - Adds server processing time
  - Higher infrastructure costs

### Decision: **browser-image-compression (Option A)**

**Rationale**:
1. **Bandwidth Savings**: Compress before upload saves user time and data costs
2. **User Experience**: Faster uploads improve form completion rates
3. **Simple Integration**: Drop-in solution with good defaults
4. **Client-Side**: Offloads work from server, reduces backend complexity

**Configuration**:
- Max size: 2MB (well below 5MB limit, leaves room for quality)
- Max width/height: 1920px (sufficient for site photos)
- Quality: 0.8 (good balance of quality and size)
- Output format: JPEG (best compression for photos)

**Implementation**:
```typescript
import imageCompression from 'browser-image-compression';

async function optimizeImage(file: File): Promise<File> {
  const options = {
    maxSizeMB: 2,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: 'image/jpeg',
  };
  
  return await imageCompression(file, options);
}
```

---

## 5. State Management

### Requirement
Manage form state, API caching, and optimistic updates for lookup and submission flows.

### Options Evaluated

#### Option A: React Query (TanStack Query)
- **Type**: Server state management + caching
- **Features**:
  - Automatic caching and invalidation
  - Optimistic updates
  - Loading/error states
  - Retry logic built-in
  - Devtools for debugging
- **Use Case**: API-heavy applications
- **Bundle Size**: ~40KB gzipped
- **Learning Curve**: Moderate

#### Option B: Zustand
- **Type**: Client state management
- **Features**:
  - Simple API (like useState but global)
  - Minimal boilerplate
  - Middleware support (persist, devtools)
  - TypeScript-first
- **Use Case**: Client-side state (form drafts, UI state)
- **Bundle Size**: ~3KB gzipped
- **Learning Curve**: Low

#### Option C: Redux Toolkit (RTK)
- **Type**: Client + server state management
- **Features**:
  - RTK Query for API (similar to React Query)
  - Robust DevTools
  - Industry standard
  - Comprehensive middleware
- **Use Case**: Large applications with complex state
- **Bundle Size**: ~45KB gzipped
- **Learning Curve**: High

### Decision: **React Query + Zustand (Hybrid Approach)**

**Rationale**:
1. **Separation of Concerns**: React Query for server state (API calls), Zustand for client state (form drafts, UI)
2. **Right Tool for Each Job**: React Query excels at API caching, Zustand excels at simple client state
3. **Minimal Overhead**: Both libraries are lightweight and performant
4. **Developer Experience**: Simple APIs reduce learning curve

**State Ownership**:
- **React Query**: Site lookup, form submission, admin dashboard data
- **Zustand**: Form drafts (local storage persistence), photo upload progress, UI state (modals, notifications)
- **React Hook Form**: Form validation and field state (local to form component)

**Implementation**:
```typescript
// React Query for API
import { useQuery, useMutation } from '@tanstack/react-query';

const { data: siteDetails } = useQuery({
  queryKey: ['site', siteId],
  queryFn: () => api.lookupSite(siteId),
  enabled: !!siteId,
});

// Zustand for client state
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useFormStore = create(
  persist(
    (set) => ({
      draftForm: null,
      saveDraft: (data) => set({ draftForm: data }),
      clearDraft: () => set({ draftForm: null }),
    }),
    { name: 'form-draft' }
  )
);
```

---

## 6. Database ORM Selection

### Requirement
Type-safe database access with migrations, schema management, and query building for PostgreSQL.

### Options Evaluated

#### Option A: Prisma
- **Features**:
  - Schema-first with Prisma Schema Language
  - Auto-generated TypeScript types
  - Prisma Studio (GUI for data browsing)
  - Migration system
  - Excellent TypeScript support
- **Performance**: Good (uses Rust engine)
- **Pros**: Best DX, type safety, active development
- **Cons**: Less control over raw SQL, abstraction overhead
- **Bundle Size**: ~1MB (runtime)

#### Option B: TypeORM
- **Features**:
  - Decorator-based models
  - Active Record and Data Mapper patterns
  - Raw SQL support
  - Migration system
- **Performance**: Good
- **Pros**: More SQL control, established library
- **Cons**: Decorator syntax less idiomatic, slower updates
- **Bundle Size**: ~500KB

#### Option C: Drizzle ORM
- **Features**:
  - SQL-like query builder
  - Lightweight and fast
  - Type-safe queries
  - Zero dependencies
  - Modern TypeScript patterns
- **Performance**: Excellent (minimal overhead)
- **Pros**: Fastest, most control, smallest bundle
- **Cons**: Newer (less mature), smaller ecosystem
- **Bundle Size**: ~50KB

### Decision: **Prisma**

**Rationale**:
1. **Type Safety**: Auto-generated types eliminate runtime errors
2. **Developer Experience**: Schema language is clear and maintainable
3. **Tooling**: Prisma Studio useful for debugging and admin tasks
4. **Migrations**: Robust migration system with rollback support
5. **Team Adoption**: Easier onboarding for future developers
6. **Active Development**: Regular updates and strong community

**Trade-off Accepted**: Slight performance overhead acceptable for improved DX and safety

**Schema Example**:
```prisma
model SiteLookup {
  id        String   @id @default(uuid())
  siteId    String   @unique
  location  String
  region    String
  details   Json?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Instruction {
  id            String   @id @default(uuid())
  siteId        String
  submittedBy   String
  recipients    String[]
  pdfUrl        String
  imageUrls     String[]
  formData      Json
  emailStatus   EmailStatus @default(PENDING)
  emailSentAt   DateTime?
  createdAt     DateTime @default(now())
  
  @@index([siteId])
  @@index([emailStatus])
}

enum EmailStatus {
  PENDING
  SENT
  FAILED
  RETRYING
}
```

---

## Summary of Decisions

| Area | Selected Technology | Primary Rationale |
|------|-------------------|-------------------|
| PDF Generation | PDFKit | Performance (< 1s), lightweight, serverless-friendly |
| Email Service | Resend | Modern DX, competitive pricing, sufficient scale |
| CSV Import | Batch Import (csv-parse) | Simplicity, adequate for expected scale (thousands of rows) |
| Image Optimization | browser-image-compression | Client-side compression, bandwidth savings, simple API |
| State Management | React Query + Zustand | Hybrid approach: server state + client state separation |
| Database ORM | Prisma | Type safety, best DX, robust tooling, active development |

---

## Next Steps (Phase 1)

1. **Create data-model.md**: Define Prisma schema with all entities
2. **Generate API contracts**: OpenAPI spec for all endpoints
3. **Write quickstart.md**: Local development setup and deployment guide
4. **Update agent context**: Add selected technologies to cursor-agent context

**Estimated Timeline**: Phase 1 design artifacts can be completed in this session.

