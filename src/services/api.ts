/**
 * API Client
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:3000'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
  }
}

export interface ProjectData {
  projectId: string
  projectName: string
  sharepointFolder?: string
  siteType?: string
  siteAddress?: string
  sitePostCode?: string
  eastings?: string
  northings?: string
  // Legacy fields for backwards compatibility
  address?: string
  city?: string
  state?: string
  zipCode?: string
  projectManager?: string
  projectNumber?: string
  contractorName?: string
  contactPerson?: string
  contactPhone?: string
  contactEmail?: string
}

/**
 * Look up project by Project ID
 */
export async function lookupProject(projectId: string): Promise<{ success: boolean; project?: ProjectData; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/projects/${encodeURIComponent(projectId)}`)
    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error?.message || 'Failed to lookup project',
      }
    }

    return {
      success: true,
      project: data.project,
    }
  } catch (error: any) {
    console.error('API error:', error)
    return {
      success: false,
      error: error.message || 'Network error',
    }
  }
}

// Legacy alias for backwards compatibility
export const lookupSite = lookupProject
export type SiteData = ProjectData

/**
 * Generate presigned URL for file upload
 */
export async function getPresignedUploadUrl(
  fileName: string,
  fileType: string
): Promise<{ success: boolean; uploadUrl?: string; publicUrl?: string; fileKey?: string; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/uploads/presigned-url`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fileName, fileType }),
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error?.message || 'Failed to get upload URL',
      }
    }

    return {
      success: true,
      uploadUrl: data.uploadUrl,
      publicUrl: data.publicUrl,
      fileKey: data.fileKey,
    }
  } catch (error: any) {
    console.error('API error:', error)
    return {
      success: false,
      error: error.message || 'Network error',
    }
  }
}

/**
 * Upload file to S3 using presigned URL
 */
export async function uploadFileToS3(presignedUrl: string, file: File): Promise<boolean> {
  try {
    const response = await fetch(presignedUrl, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type,
      },
    })

    return response.ok
  } catch (error) {
    console.error('S3 upload error:', error)
    return false
  }
}

/**
 * Generate PDF instruction
 */
export async function generatePDF(formData: any): Promise<{ success: boolean; pdfUrl?: string; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/instructions/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error?.message || 'Failed to generate PDF',
      }
    }

    return {
      success: true,
      pdfUrl: data.pdfUrl,
    }
  } catch (error: any) {
    console.error('API error:', error)
    return {
      success: false,
      error: error.message || 'Network error',
    }
  }
}

export default {
  lookupSite,
  getPresignedUploadUrl,
  uploadFileToS3,
  generatePDF,
}

