/**
 * Upload Service
 * Handles file uploads to S3 via presigned URLs
 */
import { getPresignedUploadUrl, uploadFileToS3 } from './api'

export interface UploadResult {
  success: boolean
  publicUrl?: string
  fileKey?: string
  error?: string
}

/**
 * Upload a file to S3
 * @param file - File to upload
 * @returns Upload result with public URL
 */
export async function uploadImageToS3(file: File): Promise<UploadResult> {
  try {
    // Step 1: Get presigned URL from backend
    const presignedResult = await getPresignedUploadUrl(file.name, file.type)

    if (!presignedResult.success || !presignedResult.uploadUrl) {
      return {
        success: false,
        error: presignedResult.error || 'Failed to get upload URL',
      }
    }

    // Step 2: Upload file to S3 using presigned URL
    const uploadSuccess = await uploadFileToS3(presignedResult.uploadUrl, file)

    if (!uploadSuccess) {
      return {
        success: false,
        error: 'Failed to upload file to S3',
      }
    }

    // Step 3: Return public URL
    return {
      success: true,
      publicUrl: presignedResult.publicUrl,
      fileKey: presignedResult.fileKey,
    }
  } catch (error: any) {
    console.error('Upload error:', error)
    return {
      success: false,
      error: error.message || 'Upload failed',
    }
  }
}

/**
 * Upload multiple images to S3
 * @param files - Array of files to upload
 * @returns Array of upload results
 */
export async function uploadMultipleImages(files: File[]): Promise<UploadResult[]> {
  const uploadPromises = files.map((file) => uploadImageToS3(file))
  return Promise.all(uploadPromises)
}

export default {
  uploadImageToS3,
  uploadMultipleImages,
}

