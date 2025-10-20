/**
 * Email Service
 * Handles email delivery via SendGrid with retry logic
 */
import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';
import { AppError } from '../middleware/error-handler.js';

dotenv.config();

// Initialize SendGrid
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || '';
const FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL || 'noreply@ktl.com';
const FROM_NAME = process.env.SENDGRID_FROM_NAME || 'KTL Instructions';

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
} else {
  console.warn('⚠️  SendGrid API key not configured. Email functionality will not work.');
}

export interface EmailAttachment {
  content: string; // Base64 encoded content
  filename: string;
  type: string;
  disposition: string;
}

export interface SendEmailParams {
  to: string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: EmailAttachment[];
}

export interface SendEmailResult {
  success: boolean;
  attempts: number;
  error?: string;
}

/**
 * Send email with retry logic
 * @param params - Email parameters
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @returns Result with success status and attempt count
 */
export async function sendEmail(
  params: SendEmailParams,
  maxRetries: number = 3
): Promise<SendEmailResult> {
  const { to, subject, text, html, attachments } = params;

  if (!SENDGRID_API_KEY) {
    console.error('SendGrid API key not configured');
    return {
      success: false,
      attempts: 0,
      error: 'Email service not configured',
    };
  }

  let attempts = 0;
  let lastError: any;

  while (attempts < maxRetries) {
    attempts++;

    try {
      console.log(`Attempting to send email (attempt ${attempts}/${maxRetries})...`);

      const msg = {
        to,
        from: {
          email: FROM_EMAIL,
          name: FROM_NAME,
        },
        subject,
        text,
        html,
        attachments,
      };

      await sgMail.send(msg);

      console.log(`✓ Email sent successfully to ${to.join(', ')}`);
      return {
        success: true,
        attempts,
      };
    } catch (error: any) {
      lastError = error;
      console.error(`✗ Email send attempt ${attempts} failed:`, error.message);

      // If this is the last attempt, don't wait
      if (attempts < maxRetries) {
        // Exponential backoff: 1s, 2s, 4s
        const delay = Math.pow(2, attempts - 1) * 1000;
        console.log(`  Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  // All retries failed
  console.error(`✗ Email send failed after ${attempts} attempts`);
  return {
    success: false,
    attempts,
    error: lastError?.message || 'Unknown error',
  };
}

/**
 * Send site instruction email
 * @param recipients - Array of recipient email addresses
 * @param siteId - Site ID
 * @param pdfAttachment - PDF file as base64 attachment
 * @param senderName - Name of the sender (optional)
 * @param companyName - Company name (optional)
 * @returns Send result
 */
export async function sendSiteInstruction(
  recipients: string[],
  siteId: string,
  pdfAttachment: EmailAttachment,
  senderName?: string,
  companyName?: string
): Promise<SendEmailResult> {
  const sender = senderName || 'Project Team';
  const company = companyName || 'KTL';

  const subject = `Site Instruction for ${siteId}`;
  
  const text = `Please find attached the instruction sheet for ${siteId}.\n\nRegards,\n${sender} – ${company}`;
  
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <p>Please find attached the instruction sheet for <strong>${siteId}</strong>.</p>
      <br>
      <p>
        Regards,<br>
        <strong>${sender}</strong> – ${company}
      </p>
      <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
      <p style="font-size: 12px; color: #999;">
        This is an automated message. Please do not reply to this email.
      </p>
    </div>
  `;

  return sendEmail(
    {
      to: recipients,
      subject,
      text,
      html,
      attachments: [pdfAttachment],
    },
    3 // Max 3 retries
  );
}

/**
 * Validate email addresses
 * @param emails - Array of email addresses
 * @returns True if all emails are valid
 */
export function validateEmails(emails: string[]): boolean {
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emails.every((email) => emailRegex.test(email));
}

export default {
  sendEmail,
  sendSiteInstruction,
  validateEmails,
};

