/**
 * Shared TypeScript Types for Site Instruction Form API
 * 
 * These types are derived from the OpenAPI specification and Prisma schema.
 * They should be used consistently across frontend and backend code.
 * 
 * @generated from openapi.yaml and data-model.md
 * @version 1.0.0
 */

// ===================================================================
// SITE LOOKUP TYPES
// ===================================================================

export interface SiteDetails {
  id: string;
  siteId: string;
  siteName: string;
  location: string;
  region: string;
  siteType?: string;
  primaryContact?: string;
  contactEmail?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSearchParams {
  region?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export interface SiteSearchResponse {
  data: SiteDetails[];
  total: number;
  limit: number;
  offset: number;
}

// ===================================================================
// FORM DATA TYPES
// ===================================================================

export interface ProjectInfo {
  projectName: string;
  projectNumber: string;
  contractor?: string;
}

export interface ScheduleInfo {
  startDate: string; // ISO date string (YYYY-MM-DD)
  endDate: string;   // ISO date string (YYYY-MM-DD)
  expectedDuration?: string;
}

export interface TechnicalInfo {
  workType: string;
  equipmentType?: string;
  powerRequirements?: string;
}

export interface DependencyDetails {
  dependencies: string[];
  criticalPath?: boolean;
  blockingIssues?: string;
}

export interface FormData {
  projectInfo: ProjectInfo;
  scheduleInfo: ScheduleInfo;
  technicalInfo: TechnicalInfo;
  dependencyDetails: DependencyDetails;
  additionalNotes?: string;
}

// ===================================================================
// INSTRUCTION TYPES
// ===================================================================

export interface InstructionCreateRequest {
  siteId: string;
  siteName: string;
  submittedBy: string;
  submitterEmail: string;
  recipients: string[]; // email addresses (min 1, max 10)
  formData: FormData;
  imageKeys?: string[]; // S3 keys (max 3)
  notes?: string;
}

export interface InstructionResponse {
  id: string;
  message: string;
  pdfStatus: PdfStatus;
}

export interface InstructionListItem {
  id: string;
  siteId: string;
  siteName: string;
  submittedBy: string;
  pdfStatus: PdfStatus;
  emailStatus: 'PENDING' | 'SENT' | 'FAILED' | 'PARTIAL';
  createdAt: string;
}

export interface InstructionListResponse {
  data: InstructionListItem[];
  total: number;
  limit: number;
  offset: number;
}

export interface InstructionImage {
  id: string;
  s3Url: string;
  originalName: string;
  displayOrder: number;
}

export interface InstructionDetail {
  id: string;
  siteId: string;
  siteName: string;
  submittedBy: string;
  submitterEmail: string;
  recipients: string[];
  formData: FormData;
  pdfUrl?: string;
  pdfStatus: PdfStatus;
  pdfGeneratedAt?: string;
  images: InstructionImage[];
  emailDeliveries: EmailDeliveryStatus[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InstructionFilterParams {
  siteId?: string;
  submittedBy?: string;
  status?: PdfStatus;
  startDate?: string; // ISO date
  endDate?: string;   // ISO date
  limit?: number;
  offset?: number;
}

// ===================================================================
// FILE UPLOAD TYPES
// ===================================================================

export interface PresignedUrlRequest {
  fileName: string;
  fileSize: number; // bytes, max 5MB (5242880)
  mimeType: 'image/jpeg' | 'image/png';
}

export interface PresignedUrlResponse {
  uploadUrl: string; // S3 presigned URL for PUT request
  s3Key: string;     // S3 object key for reference
  expiresIn: number; // URL expiration in seconds
}

export interface ImageMetadata {
  s3Key: string;
  originalName: string;
  fileSize: number;
  mimeType: string;
  width?: number;
  height?: number;
  displayOrder: number;
}

// ===================================================================
// EMAIL TYPES
// ===================================================================

export type EmailStatus = 
  | 'PENDING'
  | 'SENDING'
  | 'SENT'
  | 'DELIVERED'
  | 'FAILED'
  | 'BOUNCED';

export interface EmailDeliveryStatus {
  id: string;
  instructionId: string;
  recipient: string;
  status: EmailStatus;
  attemptCount: number;
  lastError?: string;
  sentAt?: string;
  deliveredAt?: string;
  nextRetryAt?: string;
}

export interface ResendEmailRequest {
  recipients?: string[]; // Optional: override original recipients
}

// ===================================================================
// ADMIN TYPES
// ===================================================================

export type ImportStatus = 
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'FAILED'
  | 'PARTIAL';

export interface CsvImportStatus {
  batchId: string;
  fileName: string;
  status: ImportStatus;
  rowsImported: number;
  rowsFailed: number;
  startedAt: string;
  completedAt?: string;
  errorMessage?: string;
}

export interface CsvRefreshRequest {
  csvUrl?: string; // Optional: custom CSV URL
}

export interface CsvRefreshResponse {
  message: string;
  batchId: string;
}

export interface AdminStats {
  totalInstructions: number;
  instructionsToday: number;
  instructionsThisWeek: number;
  pendingPdfs: number;
  failedEmails: number;
  totalSites: number;
  lastCsvImport?: string;
}

export interface FailedEmailsResponse {
  data: EmailDeliveryStatus[];
  total: number;
}

// ===================================================================
// ENUMS
// ===================================================================

export type PdfStatus = 
  | 'PENDING'
  | 'GENERATING'
  | 'COMPLETED'
  | 'FAILED';

export type UserRole = 
  | 'USER'
  | 'ADMIN';

// ===================================================================
// ERROR TYPES
// ===================================================================

export interface ApiError {
  error: string;
  message: string;
  code?: string;
}

export interface ValidationErrorDetail {
  field: string;
  message: string;
  code?: string;
}

export interface ValidationError extends ApiError {
  validationErrors: ValidationErrorDetail[];
}

// ===================================================================
// UTILITY TYPES
// ===================================================================

/**
 * Generic paginated response wrapper
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

/**
 * Generic API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

/**
 * Type guard for validation errors
 */
export function isValidationError(error: any): error is ValidationError {
  return error && error.error === 'ValidationError' && Array.isArray(error.validationErrors);
}

/**
 * Type guard for API errors
 */
export function isApiError(error: any): error is ApiError {
  return error && typeof error.error === 'string' && typeof error.message === 'string';
}

// ===================================================================
// FRONTEND-SPECIFIC TYPES
// ===================================================================

/**
 * Form state for React Hook Form
 */
export interface InstructionFormState extends FormData {
  siteId: string;
  siteName: string;
  submittedBy: string;
  submitterEmail: string;
  recipients: string[];
  notes?: string;
}

/**
 * Image upload progress tracking (frontend only)
 */
export interface ImageUploadProgress {
  file: File;
  s3Key?: string;
  progress: number; // 0-100
  status: 'idle' | 'compressing' | 'uploading' | 'completed' | 'failed';
  error?: string;
}

/**
 * Form draft for local storage persistence
 */
export interface FormDraft {
  data: Partial<InstructionFormState>;
  savedAt: string;
  siteId?: string;
}

// ===================================================================
// BACKEND-SPECIFIC TYPES
// ===================================================================

/**
 * Background job payload for PDF generation
 */
export interface PdfGenerationJob {
  instructionId: string;
  formData: FormData;
  imageUrls: string[];
  siteId: string;
  siteName: string;
}

/**
 * Background job payload for email sending
 */
export interface EmailSendJob {
  instructionId: string;
  recipient: string;
  pdfUrl: string;
  subject: string;
  attemptCount: number;
}

/**
 * CSV row structure (parsed from CSV file)
 */
export interface CsvSiteRow {
  siteId: string;
  siteName: string;
  location: string;
  region: string;
  siteType?: string;
  primaryContact?: string;
  contactEmail?: string;
  [key: string]: any; // Additional columns go into metadata
}

// ===================================================================
// TYPE CONSTANTS
// ===================================================================

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
export const MAX_IMAGES = 3;
export const MAX_RECIPIENTS = 10;
export const MAX_NOTES_LENGTH = 5000;

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png'] as const;
export type AllowedImageType = typeof ALLOWED_IMAGE_TYPES[number];

export const PDF_STATUSES = ['PENDING', 'GENERATING', 'COMPLETED', 'FAILED'] as const;
export const EMAIL_STATUSES = ['PENDING', 'SENDING', 'SENT', 'DELIVERED', 'FAILED', 'BOUNCED'] as const;
export const IMPORT_STATUSES = ['IN_PROGRESS', 'COMPLETED', 'FAILED', 'PARTIAL'] as const;

// ===================================================================
// VALIDATION HELPERS
// ===================================================================

/**
 * Validate email format (simple regex)
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate image file
 */
export function isValidImageFile(file: File): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit` };
  }
  
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as AllowedImageType)) {
    return { valid: false, error: `File type must be ${ALLOWED_IMAGE_TYPES.join(' or ')}` };
  }
  
  return { valid: true };
}

/**
 * Validate date range
 */
export function isValidDateRange(startDate: string, endDate: string): boolean {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start <= end;
}

