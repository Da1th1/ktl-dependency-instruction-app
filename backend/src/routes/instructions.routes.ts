/**
 * Instructions API Routes
 * Endpoints for instruction generation and management
 */
import { Router } from 'express';
import { asyncHandler } from '../middleware/error-handler.js';
import { generateInstruction, sendInstruction } from '../controllers/instruction.controller.js';

const router = Router();

/**
 * POST /api/instructions/generate
 * Generate PDF instruction from form data
 */
router.post('/generate', asyncHandler(generateInstruction));

/**
 * POST /api/instructions/send
 * Send instruction via email
 */
router.post('/send', asyncHandler(sendInstruction));

export default router;

