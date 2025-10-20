/**
 * Uploads API Routes
 * Endpoints for file upload operations
 */
import { Router, Request, Response } from 'express';
import { asyncHandler } from '../middleware/error-handler.js';
import { generatePresignedUploadUrl } from '../services/s3.service.js';

const router = Router();

/**
 * POST /api/uploads/presigned-url
 * Generate a presigned URL for file upload
 */
router.post(
  '/presigned-url',
  asyncHandler(async (req: Request, res: Response) => {
    const { fileName, fileType, folder } = req.body;

    // Validate input
    if (!fileName || !fileType) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_REQUEST',
          message: 'fileName and fileType are required',
        },
      });
    }

    // Validate file type (only images)
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(fileType)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_FILE_TYPE',
          message: 'Only JPEG and PNG images are allowed',
        },
      });
    }

    // Generate presigned URL
    const result = await generatePresignedUploadUrl(
      fileName,
      fileType,
      folder || 'uploads'
    );

    res.json({
      success: true,
      ...result,
    });
  })
);

export default router;

