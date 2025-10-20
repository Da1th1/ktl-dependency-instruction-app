/**
 * Instruction Repository
 * Handles database operations for instruction records
 */
import { query, getClient } from '../utils/db.js';
import { AppError } from '../middleware/error-handler.js';

export interface InstructionRecord {
  id: string;
  siteId: string;
  formData: any;
  pdfUrl: string;
  pdfFilename: string;
  recipientEmails: string[];
  senderName?: string;
  senderEmail?: string;
  sendStatus: 'pending' | 'sent' | 'failed';
  sendAttempts: number;
  sentAt?: Date;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateInstructionParams {
  siteId: string;
  formData: any;
  pdfUrl: string;
  pdfFilename: string;
  recipientEmails: string[];
  senderName?: string;
  senderEmail?: string;
}

export interface UpdateSendStatusParams {
  id: string;
  sendStatus: 'sent' | 'failed';
  sendAttempts: number;
  sentAt?: Date;
  errorMessage?: string;
}

/**
 * Create a new instruction record
 * @param params - Instruction parameters
 * @returns Created instruction record
 */
export async function createInstruction(
  params: CreateInstructionParams
): Promise<InstructionRecord> {
  try {
    const result = await query(
      `INSERT INTO instructions (
        site_id, form_data, pdf_url, pdf_filename,
        recipient_emails, sender_name, sender_email,
        send_status, send_attempts
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', 0)
      RETURNING 
        id,
        site_id as "siteId",
        form_data as "formData",
        pdf_url as "pdfUrl",
        pdf_filename as "pdfFilename",
        recipient_emails as "recipientEmails",
        sender_name as "senderName",
        sender_email as "senderEmail",
        send_status as "sendStatus",
        send_attempts as "sendAttempts",
        sent_at as "sentAt",
        error_message as "errorMessage",
        created_at as "createdAt",
        updated_at as "updatedAt"`,
      [
        params.siteId,
        JSON.stringify(params.formData),
        params.pdfUrl,
        params.pdfFilename,
        params.recipientEmails,
        params.senderName || null,
        params.senderEmail || null,
      ]
    );

    return result.rows[0];
  } catch (error) {
    console.error('Error creating instruction:', error);
    throw new AppError('Failed to create instruction record', 500, 'DB_CREATE_ERROR');
  }
}

/**
 * Update send status of an instruction
 * @param params - Update parameters
 * @returns Updated instruction record
 */
export async function updateSendStatus(
  params: UpdateSendStatusParams
): Promise<InstructionRecord> {
  try {
    const result = await query(
      `UPDATE instructions
      SET 
        send_status = $2,
        send_attempts = $3,
        sent_at = $4,
        error_message = $5,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING 
        id,
        site_id as "siteId",
        form_data as "formData",
        pdf_url as "pdfUrl",
        pdf_filename as "pdfFilename",
        recipient_emails as "recipientEmails",
        sender_name as "senderName",
        sender_email as "senderEmail",
        send_status as "sendStatus",
        send_attempts as "sendAttempts",
        sent_at as "sentAt",
        error_message as "errorMessage",
        created_at as "createdAt",
        updated_at as "updatedAt"`,
      [
        params.id,
        params.sendStatus,
        params.sendAttempts,
        params.sentAt || null,
        params.errorMessage || null,
      ]
    );

    if (result.rows.length === 0) {
      throw new AppError('Instruction not found', 404, 'NOT_FOUND');
    }

    return result.rows[0];
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    console.error('Error updating send status:', error);
    throw new AppError('Failed to update instruction status', 500, 'DB_UPDATE_ERROR');
  }
}

/**
 * Find instruction by ID
 * @param id - Instruction UUID
 * @returns Instruction record or null
 */
export async function findInstructionById(
  id: string
): Promise<InstructionRecord | null> {
  try {
    const result = await query(
      `SELECT 
        id,
        site_id as "siteId",
        form_data as "formData",
        pdf_url as "pdfUrl",
        pdf_filename as "pdfFilename",
        recipient_emails as "recipientEmails",
        sender_name as "senderName",
        sender_email as "senderEmail",
        send_status as "sendStatus",
        send_attempts as "sendAttempts",
        sent_at as "sentAt",
        error_message as "errorMessage",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM instructions
      WHERE id = $1`,
      [id]
    );

    return result.rows.length > 0 ? result.rows[0] : null;
  } catch (error) {
    console.error('Error finding instruction:', error);
    throw new AppError('Failed to find instruction', 500, 'DB_FIND_ERROR');
  }
}

/**
 * List all instructions with pagination
 * @param limit - Maximum number of records
 * @param offset - Number of records to skip
 * @returns Array of instruction records
 */
export async function listInstructions(
  limit: number = 50,
  offset: number = 0
): Promise<InstructionRecord[]> {
  try {
    const result = await query(
      `SELECT 
        id,
        site_id as "siteId",
        form_data as "formData",
        pdf_url as "pdfUrl",
        pdf_filename as "pdfFilename",
        recipient_emails as "recipientEmails",
        sender_name as "senderName",
        sender_email as "senderEmail",
        send_status as "sendStatus",
        send_attempts as "sendAttempts",
        sent_at as "sentAt",
        error_message as "errorMessage",
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM instructions
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    return result.rows;
  } catch (error) {
    console.error('Error listing instructions:', error);
    throw new AppError('Failed to list instructions', 500, 'DB_LIST_ERROR');
  }
}

/**
 * Delete an instruction record
 * @param id - Instruction UUID
 * @returns True if deleted
 */
export async function deleteInstruction(id: string): Promise<boolean> {
  try {
    const result = await query('DELETE FROM instructions WHERE id = $1', [id]);
    return (result.rowCount || 0) > 0;
  } catch (error) {
    console.error('Error deleting instruction:', error);
    throw new AppError('Failed to delete instruction', 500, 'DB_DELETE_ERROR');
  }
}

export default {
  createInstruction,
  updateSendStatus,
  findInstructionById,
  listInstructions,
  deleteInstruction,
};

