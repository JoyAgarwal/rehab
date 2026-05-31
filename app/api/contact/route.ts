import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import nodemailer from 'nodemailer'

// ---- Zod validation schema ----
const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  country: z.string().min(2, 'Country is required').max(80),
  condition: z.string().min(1, 'Please select a condition'),
  patientAge: z.string().optional(),
  preferredCity: z.string().optional(),
  budget: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  description: z.string().max(2000).optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>

// ---- Email transporter (configure via .env.local) ----
function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

function buildEmailHtml(data: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; }
        .header { background: linear-gradient(135deg, #0B2545, #0D9488); padding: 28px 32px; border-radius: 12px 12px 0 0; }
        .header h1 { color: white; margin: 0; font-size: 1.3rem; }
        .header p { color: rgba(255,255,255,0.75); margin: 4px 0 0; font-size: 0.85rem; }
        .body { background: #f8fafc; padding: 28px 32px; border: 1px solid #e2e8f0; border-top: none; }
        .field { margin-bottom: 18px; }
        .label { font-size: 0.72rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
        .value { font-size: 0.92rem; color: #0f172a; font-weight: 500; background: white; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .footer { background: #070F1F; padding: 16px 32px; border-radius: 0 0 12px 12px; font-size: 0.72rem; color: rgba(255,255,255,0.4); }
        .highlight { color: #0D9488; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>New Patient Inquiry — NeuroRehab India</h1>
        <p>Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
      </div>
      <div class="body">
        <div class="grid">
          <div class="field"><div class="label">Full Name</div><div class="value">${data.fullName}</div></div>
          <div class="field"><div class="label">Country</div><div class="value">${data.country}</div></div>
          <div class="field"><div class="label">Condition / Diagnosis</div><div class="value highlight">${data.condition}</div></div>
          <div class="field"><div class="label">Patient Age</div><div class="value">${data.patientAge || 'Not specified'}</div></div>
          <div class="field"><div class="label">Email</div><div class="value">${data.email}</div></div>
          <div class="field"><div class="label">WhatsApp</div><div class="value">${data.whatsapp || 'Not provided'}</div></div>
          <div class="field"><div class="label">Preferred City</div><div class="value">${data.preferredCity || 'No preference'}</div></div>
          <div class="field"><div class="label">Budget (USD)</div><div class="value">${data.budget || 'Not specified'}</div></div>
        </div>
        ${data.description ? `<div class="field"><div class="label">Case Description</div><div class="value" style="white-space:pre-wrap">${data.description}</div></div>` : ''}
      </div>
      <div class="footer">NeuroRehab India — International Patient Platform | This is an automated inquiry notification.</div>
    </body>
    </html>
  `
}

// ---- POST handler ----
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate
    const parseResult = contactSchema.safeParse(body)
    if (!parseResult.success) {
      return NextResponse.json(
        { success: false, errors: parseResult.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const data = parseResult.data

    // Send email if SMTP is configured
    const smtpConfigured = process.env.SMTP_USER && process.env.SMTP_PASS
    if (smtpConfigured) {
      const transporter = createTransporter()
      await transporter.sendMail({
        from: `"NeuroRehab India" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL_TO || process.env.SMTP_USER,
        replyTo: data.email,
        subject: `New Inquiry: ${data.condition} — ${data.fullName} (${data.country})`,
        html: buildEmailHtml(data),
      })

      // Send confirmation to user
      await transporter.sendMail({
        from: `"NeuroRehab India" <${process.env.SMTP_USER}>`,
        to: data.email,
        subject: 'We received your inquiry — NeuroRehab India',
        html: `
          <div style="font-family:'Segoe UI',sans-serif;color:#1e293b;max-width:560px;margin:0 auto;">
            <div style="background:linear-gradient(135deg,#0B2545,#0D9488);padding:28px 32px;border-radius:12px 12px 0 0;">
              <h1 style="color:white;margin:0;font-size:1.2rem;">Thank You, ${data.fullName}</h1>
              <p style="color:rgba(255,255,255,0.75);margin:4px 0 0;font-size:0.85rem;">Your inquiry has been received.</p>
            </div>
            <div style="background:#f8fafc;padding:28px 32px;border:1px solid #e2e8f0;border-top:none;">
              <p style="font-size:0.92rem;line-height:1.7;margin-bottom:16px;">
                Our patient coordination team will review your case and respond within <strong>24 hours</strong> with personalized hospital recommendations tailored to your diagnosis and goals.
              </p>
              <p style="font-size:0.85rem;color:#64748b;line-height:1.6;">
                If you have urgent questions, you can reach us on WhatsApp at <strong>+91 99999 99999</strong>.
              </p>
            </div>
            <div style="background:#070F1F;padding:16px 32px;border-radius:0 0 12px 12px;font-size:0.72rem;color:rgba(255,255,255,0.4);">
              NeuroRehab India — International Patient Platform. This platform does not provide medical advice.
            </div>
          </div>
        `,
      })
    } else {
      // Development fallback — log to console
      console.log('[NeuroRehab India] New Inquiry (SMTP not configured):')
      console.log(JSON.stringify(data, null, 2))
    }

    return NextResponse.json({ success: true, message: 'Inquiry submitted successfully.' })
  } catch (error) {
    console.error('[contact/route] Error:', error)
    return NextResponse.json(
      { success: false, message: 'An error occurred. Please try again.' },
      { status: 500 }
    )
  }
}

// ---- GET — health check ----
export async function GET() {
  return NextResponse.json({ status: 'ok', service: 'NeuroRehab India Contact API' })
}
