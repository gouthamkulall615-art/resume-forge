import { Router } from 'express';
import { ResumeData, TemplateId } from '../../../shared/types/resume.js';
import Handlebars from 'handlebars';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

/**
 * Helper to compile handlebars template
 */
async function compileTemplate(templateName: string, data: any) {
  const templatePath = path.join(process.cwd(), 'src', 'templates', `${templateName}.hbs`);
  const templateHtml = await fs.readFile(templatePath, 'utf8');
  const template = Handlebars.compile(templateHtml);
  return template(data);
}

/**
 * POST /api/export/pdf
 * Generates a PDF from ResumeData using Handlebars and Puppeteer
 */
router.post('/pdf', async (req, res) => {
  try {
    const { resume, templateId }: { resume: ResumeData; templateId: TemplateId } = req.body;

    if (!resume || !templateId) {
      return res.status(400).json({ error: 'resume and templateId are required' });
    }

    // 1. Render HTML
    const html = await compileTemplate(templateId, resume);

    // 2. Launch Puppeteer
    // In production, you might want to use a pool of browser instances or a service
    const browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(
        process.env.VERCEL ? undefined : process.env.LOCAL_CHROMIUM_PATH
      ),
      headless: 'shell',
    });

    const page = await browser.newPage();

    // Set content and wait for network to be idle (useful if template loads external fonts)
    await page.setContent(html, { waitUntil: 'load' });

    // 3. Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true, // Needed if template uses background colors
      margin: {
        top: '0px',
        right: '0px',
        bottom: '0px',
        left: '0px',
      },
    });

    await browser.close();

    // 4. Send the PDF as a binary response
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="resume.pdf"',
      'Content-Length': pdfBuffer.length,
    });

    return res.end(pdfBuffer);

  } catch (error) {
    console.error('Error in /api/export/pdf:', error);
    return res.status(500).json({ error: 'Failed to generate PDF' });
  }
});

export default router;
