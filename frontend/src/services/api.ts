const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

export interface ApiError {
  error: string
  details?: any
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw {
          error: data.error || 'Request failed',
          details: data.details,
          status: response.status,
        }
      }

      return data
    } catch (error: any) {
      if (error.error) throw error
      throw {
        error: error.message || 'Network error',
        status: 0,
      }
    }
  }

  // Site lookup
  async lookupSite(siteId: string) {
    return this.request<{
      success: boolean
      site: {
        siteId: string
        siteName: string
        address: string
        city?: string
        state?: string
        zipCode?: string
        projectManager: string
        projectNumber?: string
        contractorName?: string
        contactPerson?: string
        contactPhone?: string
        contactEmail?: string
      }
    }>(`/sites/${encodeURIComponent(siteId)}`)
  }

  // Image upload
  async getPresignedUrl(file: { filename: string; contentType: string; size: number }) {
    return this.request<{
      success: boolean
      uploadUrl: string
      fileKey: string
      fileUrl: string
    }>('/upload/presigned', {
      method: 'POST',
      body: JSON.stringify(file),
    })
  }

  async uploadToS3(uploadUrl: string, file: File) {
    const response = await fetch(uploadUrl, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type,
      },
    })

    if (!response.ok) {
      throw new Error('Failed to upload file to S3')
    }
  }

  // Form submission
  async submitInstruction(data: any) {
    return this.request<{
      success: boolean
      instructionId: string
      message: string
    }>('/instructions', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Generate PDF
  async generatePdf(instructionId: string) {
    return this.request<{
      success: boolean
      pdfUrl: string
      pdfFilename: string
      generationTimeMs: number
    }>(`/instructions/${instructionId}/generate-pdf`, {
      method: 'POST',
    })
  }

  // Send instruction
  async sendInstruction(instructionId: string, recipientEmails: string[]) {
    return this.request<{
      success: boolean
      message: string
      instructionId: string
      recipientEmails: string[]
      emailJobId: string
    }>(`/instructions/${instructionId}/send`, {
      method: 'POST',
      body: JSON.stringify({ recipientEmails }),
    })
  }

  // Admin endpoints
  async listInstructions(params: {
    limit?: number
    offset?: number
    siteId?: string
    emailStatus?: string
  } = {}) {
    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) searchParams.append(key, String(value))
    })

    return this.request<{
      success: boolean
      instructions: any[]
      totalCount: number
      hasMore: boolean
      page: number
      totalPages: number
    }>(`/admin/instructions?${searchParams.toString()}`)
  }

  async getInstruction(instructionId: string) {
    return this.request<{
      success: boolean
      instruction: any
    }>(`/admin/instructions/${instructionId}`)
  }

  async deleteInstruction(instructionId: string) {
    return this.request<{
      success: boolean
      message: string
    }>(`/admin/instructions/${instructionId}`, {
      method: 'DELETE',
    })
  }

  async resendInstruction(instructionId: string, recipientEmails: string[]) {
    return this.request<{
      success: boolean
      message: string
      jobId: string
    }>(`/admin/instructions/${instructionId}/resend`, {
      method: 'POST',
      body: JSON.stringify({ recipientEmails }),
    })
  }

  async getInstructionDownloadUrl(instructionId: string) {
    return this.request<{
      success: boolean
      downloadUrl: string
      filename: string
    }>(`/admin/instructions/${instructionId}/download`)
  }

  async getDashboardStats() {
    return this.request<{
      success: boolean
      stats: {
        totalInstructions: number
        pendingEmails: number
        sentEmails: number
        failedEmails: number
        instructionsToday: number
      }
    }>('/admin/stats')
  }

  async reloadCsvData() {
    return this.request<{
      success: boolean
      message: string
      recordsImported: number
      filename: string
    }>('/admin/reload-csv', {
      method: 'POST',
    })
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
export default apiClient

