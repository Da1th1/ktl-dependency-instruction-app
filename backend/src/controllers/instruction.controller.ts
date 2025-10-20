/**
 * Instruction Controller
 * Handles HTTP requests for instruction operations
 */
import { Request, Response } from 'express';
import { generateInstructionPDF, generatePDFFilename } from '../services/pdf.service.js';
import { uploadFile } from '../services/s3.service.js';
import { createInstruction, updateSendStatus } from '../repositories/instruction.repository.js';
import { sendSiteInstruction, validateEmails } from '../services/email.service.js';
import { AppError } from '../middleware/error-handler.js';

/**
 * Generate PDF instruction
 * POST /api/instructions/generate
 */
export async function generateInstruction(req: Request, res: Response) {
  try {
    const formData = req.body;

    if (!formData || !formData.projectInfo) {
      throw new AppError('Invalid form data', 400, 'INVALID_FORM_DATA');
    }

    // Generate PDF
    console.log('Generating PDF for site:', formData.siteId || 'UNKNOWN');
    const pdfBuffer = await generateInstructionPDF(formData);

    // Generate filename
    const siteId = formData.siteId || 'UNKNOWN';
    const filename = generatePDFFilename(siteId);

    // Upload PDF to S3
    console.log('Uploading PDF to S3...');
    const pdfUrl = await uploadFile(
      pdfBuffer,
      filename,
      'application/pdf',
      'pdfs'
    );

    console.log('PDF generated and uploaded successfully:', pdfUrl);

    res.json({
      success: true,
      pdfUrl,
      filename,
      message: 'PDF generated successfully',
    });
  } catch (error: any) {
    console.error('Generate instruction error:', error);
    throw error;
  }
}

/**
 * Send instruction via email
 * POST /api/instructions/send
 */
export async function sendInstruction(req: Request, res: Response) {
  try {
    const { formData, recipients, pdfUrl, pdfFilename } = req.body;

    // Validate input
    if (!formData || !recipients || !Array.isArray(recipients) || recipients.length === 0) {
      throw new AppError(
        'Missing required fields: formData, recipients',
        400,
        'INVALID_REQUEST'
      );
    }

    if (!validateEmails(recipients)) {
      throw new AppError('Invalid email address(es)', 400, 'INVALID_EMAIL');
    }

    let finalPdfUrl = pdfUrl;
    let finalFilename = pdfFilename;

    // If no PDF URL provided, generate PDF first
    if (!finalPdfUrl) {
      console.log('Generating PDF before sending...');
      const pdfBuffer = await generateInstructionPDF(formData);
      const siteId = formData.siteId || 'UNKNOWN';
      finalFilename = generatePDFFilename(siteId);
      finalPdfUrl = await uploadFile(pdfBuffer, finalFilename, 'application/pdf', 'pdfs');
    }

    // Create instruction record
    const siteId = formData.siteId || 'UNKNOWN';
    const instruction = await createInstruction({
      siteId,
      formData,
      pdfUrl: finalPdfUrl,
      pdfFilename: finalFilename,
      recipientEmails: recipients,
    });

    // Download PDF from S3 and convert to base64 for email attachment
    console.log('Preparing PDF for email...');
    const pdfResponse = await fetch(finalPdfUrl);
    const pdfArrayBuffer = await pdfResponse.arrayBuffer();
    const pdfBase64 = Buffer.from(pdfArrayBuffer).toString('base64');

    // Send email with attachment
    console.log(`Sending email to ${recipients.length} recipient(s)...`);
    const emailResult = await sendSiteInstruction(
      recipients,
      siteId,
      {
        content: pdfBase64,
        filename: finalFilename,
        type: 'application/pdf',
        disposition: 'attachment',
      }
    );

    // Update instruction status
    await updateSendStatus({
      id: instruction.id,
      sendStatus: emailResult.success ? 'sent' : 'failed',
      sendAttempts: emailResult.attempts,
      sentAt: emailResult.success ? new Date() : undefined,
      errorMessage: emailResult.error,
    });

    if (emailResult.success) {
      res.json({
        success: true,
        message: `Instruction sent successfully to ${recipients.join(', ')}`,
        instructionId: instruction.id,
        pdfUrl: finalPdfUrl,
      });
    } else {
      throw new AppError(
        `Failed to send email after ${emailResult.attempts} attempts: ${emailResult.error}`,
        500,
        'EMAIL_SEND_FAILED'
      );
    }
  } catch (error: any) {
    console.error('Send instruction error:', error);
    throw error;
  }
}

export default {
  generateInstruction,
  sendInstruction,
};

