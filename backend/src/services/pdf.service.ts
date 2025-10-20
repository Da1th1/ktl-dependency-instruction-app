/**
 * PDF Generation Service
 * Uses Puppeteer to generate PDFs from HTML templates
 */
import puppeteer, { Browser } from 'puppeteer';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { AppError } from '../middleware/error-handler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let browserInstance: Browser | null = null;

/**
 * Get or create browser instance
 */
async function getBrowser(): Promise<Browser> {
  if (!browserInstance) {
    browserInstance = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  }
  return browserInstance;
}

/**
 * Close browser instance
 */
export async function closeBrowser(): Promise<void> {
  if (browserInstance) {
    await browserInstance.close();
    browserInstance = null;
  }
}

/**
 * Simple template replacement (supports {{variable}} syntax)
 */
function renderTemplate(template: string, data: any): string {
  return template.replace(/\{\{(#if|#each|\/if|\/each)?\s*([^}]+)\}\}/g, (match, directive, key) => {
    if (!directive) {
      // Simple variable replacement
      const keys = key.trim().split('.');
      let value: any = data;
      
      for (const k of keys) {
        value = value?.[k];
      }
      
      return value !== undefined && value !== null ? String(value) : '';
    }
    
    // For #if and #each, we'll handle these manually for now
    return match;
  });
}

/**
 * Generate PDF from form data
 */
export async function generateInstructionPDF(formData: any): Promise<Buffer> {
  const startTime = Date.now();
  
  try {
    console.log('Starting PDF generation...');

    // Read HTML template
    const templatePath = join(__dirname, '../templates/instruction-pdf.html');
    let htmlTemplate = readFileSync(templatePath, 'utf-8');

    // Prepare data for template
    const siteId = formData.siteId || 'UNKNOWN';
    const generatedDate = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    // Map priority to CSS class
    const priorityClass = (formData.dependencyDetails?.priority || 'Medium').toLowerCase();

    const templateData = {
      siteId,
      generatedDate,
      projectInfo: {
        projectName: formData.projectInfo?.projectName || '',
        projectNumber: formData.projectInfo?.projectNumber || '',
        location: formData.projectInfo?.location || '',
        contractorName: formData.projectInfo?.contractorName || '',
        contactPerson: formData.projectInfo?.contactPerson || '',
        contactPhone: formData.projectInfo?.contactPhone || '',
        contactEmail: formData.projectInfo?.contactEmail || '',
      },
      dependencyDetails: {
        dependencyType: formData.dependencyDetails?.dependencyType || '',
        priority: formData.dependencyDetails?.priority || 'Medium',
        priorityClass,
        description: formData.dependencyDetails?.description || '',
        requiredBy: formData.dependencyDetails?.requiredBy || '',
        estimatedDuration: formData.dependencyDetails?.estimatedDuration || '',
        dependencies: formData.dependencyDetails?.dependencies || '',
      },
      technicalInfo: {
        equipmentRequired: formData.technicalInfo?.equipmentRequired || '',
        materialsRequired: formData.technicalInfo?.materialsRequired || '',
        specialRequirements: formData.technicalInfo?.specialRequirements || 'None',
        safetyConsiderations: formData.technicalInfo?.safetyConsiderations || '',
        qualityStandards: formData.technicalInfo?.qualityStandards || '',
      },
      scheduleInfo: {
        startDate: formData.scheduleInfo?.startDate || '',
        endDate: formData.scheduleInfo?.endDate || '',
        criticalPath: formData.scheduleInfo?.criticalPath ? 'Yes' : 'No',
        bufferDays: formData.scheduleInfo?.bufferDays || 'N/A',
        milestones: formData.scheduleInfo?.milestones || 'None',
      },
      additionalNotes: formData.additionalNotes || '',
      hasPhotos: formData.sitePhotos && formData.sitePhotos.length > 0,
      photos: (formData.sitePhotos || []).map((photo: any, index: number) => ({
        url: photo.publicUrl || photo.preview || '',
        index: index + 1,
      })),
    };

    // Handle conditional sections
    if (templateData.hasPhotos) {
      htmlTemplate = htmlTemplate.replace('{{#if hasPhotos}}', '').replace('{{/if}}', '');
      
      // Handle photo loop
      const photoItems = templateData.photos
        .map((photo: any) => `
          <div class="photo">
            <img src="${photo.url}" alt="Site photo ${photo.index}" />
            <div class="photo-caption">Photo ${photo.index}</div>
          </div>
        `)
        .join('');
      
      htmlTemplate = htmlTemplate.replace(/\{\{#each photos\}\}.*?\{\{\/each\}\}/s, photoItems);
    } else {
      htmlTemplate = htmlTemplate.replace(/\{\{#if hasPhotos\}\}.*?\{\{\/if\}\}/s, '');
    }

    // Handle additional notes conditional
    if (templateData.additionalNotes) {
      htmlTemplate = htmlTemplate.replace(/\{\{#if additionalNotes\}\}/g, '').replace(/\{\{\/if\}\}/g, '');
    } else {
      htmlTemplate = htmlTemplate.replace(/\{\{#if additionalNotes\}\}.*?\{\{\/if\}\}/s, '');
    }

    // Render template with data
    const html = renderTemplate(htmlTemplate, templateData);

    // Generate PDF with Puppeteer
    const browser = await getBrowser();
    const page = await browser.newPage();

    await page.setContent(html, {
      waitUntil: 'networkidle0',
    });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '20mm',
        bottom: '20mm',
        left: '20mm',
      },
    });

    await page.close();

    const duration = Date.now() - startTime;
    console.log(`✓ PDF generated successfully in ${duration}ms`);

    return pdfBuffer;
  } catch (error: any) {
    console.error('PDF generation error:', error);
    throw new AppError(
      'Failed to generate PDF',
      500,
      'PDF_GENERATION_ERROR'
    );
  }
}

/**
 * Generate PDF filename based on site ID and date
 */
export function generatePDFFilename(siteId: string): string {
  const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const sanitizedSiteId = siteId.replace(/[^a-zA-Z0-9-]/g, '_');
  return `${sanitizedSiteId}_${date}_Instruction.pdf`;
}

export default {
  generateInstructionPDF,
  generatePDFFilename,
  closeBrowser,
};

