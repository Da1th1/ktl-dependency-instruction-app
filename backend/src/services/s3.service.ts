/**
 * S3 Service
 * Handles file uploads to AWS S3 and generates presigned URLs
 */
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import dotenv from 'dotenv';
import { AppError } from '../middleware/error-handler.js';

dotenv.config();

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.S3_BUCKET || '';

export interface PresignedUrlResult {
  uploadUrl: string;
  fileKey: string;
  publicUrl: string;
}

/**
 * Generate a presigned URL for uploading a file
 * @param fileName - Original filename
 * @param fileType - MIME type of the file
 * @param folder - Optional folder path in S3
 * @returns Presigned URL and file key
 */
export async function generatePresignedUploadUrl(
  fileName: string,
  fileType: string,
  folder: string = 'uploads'
): Promise<PresignedUrlResult> {
  try {
    if (!BUCKET_NAME) {
      throw new AppError('S3 bucket not configured', 500, 'S3_CONFIG_ERROR');
    }

    // Generate unique file key
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(7);
    const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileKey = `${folder}/${timestamp}-${randomString}-${sanitizedFileName}`;

    // Create presigned URL for upload
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: fileKey,
      ContentType: fileType,
    });

    const uploadUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 300, // 5 minutes
    });

    const publicUrl = `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`;

    return {
      uploadUrl,
      fileKey,
      publicUrl,
    };
  } catch (error: any) {
    console.error('Error generating presigned URL:', error);
    throw new AppError(
      'Failed to generate upload URL',
      500,
      'S3_PRESIGNED_URL_ERROR'
    );
  }
}

/**
 * Upload a file directly to S3
 * @param fileBuffer - File buffer to upload
 * @param fileName - Original filename
 * @param contentType - MIME type
 * @param folder - Optional folder path
 * @returns Public URL of the uploaded file
 */
export async function uploadFile(
  fileBuffer: Buffer,
  fileName: string,
  contentType: string,
  folder: string = 'pdfs'
): Promise<string> {
  try {
    if (!BUCKET_NAME) {
      throw new AppError('S3 bucket not configured', 500, 'S3_CONFIG_ERROR');
    }

    // Generate unique file key
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(7);
    const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileKey = `${folder}/${timestamp}-${randomString}-${sanitizedFileName}`;

    // Upload to S3
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: fileKey,
      Body: fileBuffer,
      ContentType: contentType,
    });

    await s3Client.send(command);

    const publicUrl = `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`;

    console.log(`✓ File uploaded to S3: ${fileKey}`);
    return publicUrl;
  } catch (error: any) {
    console.error('Error uploading file to S3:', error);
    throw new AppError('Failed to upload file to S3', 500, 'S3_UPLOAD_ERROR');
  }
}

/**
 * Generate a presigned URL for downloading a file
 * @param fileKey - S3 file key
 * @returns Presigned download URL
 */
export async function generatePresignedDownloadUrl(fileKey: string): Promise<string> {
  try {
    if (!BUCKET_NAME) {
      throw new AppError('S3 bucket not configured', 500, 'S3_CONFIG_ERROR');
    }

    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: fileKey,
    });

    const downloadUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 3600, // 1 hour
    });

    return downloadUrl;
  } catch (error: any) {
    console.error('Error generating presigned download URL:', error);
    throw new AppError(
      'Failed to generate download URL',
      500,
      'S3_DOWNLOAD_URL_ERROR'
    );
  }
}

/**
 * Extract file key from S3 URL
 * @param url - Full S3 URL
 * @returns File key
 */
export function extractFileKeyFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.substring(1); // Remove leading slash
  } catch (error) {
    throw new AppError('Invalid S3 URL', 400, 'INVALID_S3_URL');
  }
}

export default {
  generatePresignedUploadUrl,
  uploadFile,
  generatePresignedDownloadUrl,
  extractFileKeyFromUrl,
};
