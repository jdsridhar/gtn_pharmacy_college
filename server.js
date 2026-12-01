import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT) || 5000

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
  : true

app.use(cors({ origin: allowedOrigins }))
app.use(express.json())

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: (Number(process.env.SMTP_PORT) || 465) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/enquiry', async (req, res) => {
  try {
    const { name, email, phone, course, message } = req.body || {}
    if (!name?.trim() || !email?.trim() || !phone?.trim()) {
      return res.status(400).json({ error: 'Name, email, and phone are required.' })
    }
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return res.status(500).json({ error: 'SMTP credentials are not configured on the server.' })
    }

    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    const cleanCourse = course?.trim() || 'General Enquiry'
    const cleanMessage = message?.trim() || '—'

    await transporter.sendMail({
      from: `"GTN College of Pharmacy Website" <${process.env.SMTP_USER}>`,
      to: process.env.ENQUIRY_TO || 'gtnpharmacy2024@gmail.com',
      replyTo: email.trim(),
      subject: `[Admission Enquiry] ${cleanCourse} – ${name.trim()}`,
      text: [
        'GTN College of Pharmacy – New Admission / General Enquiry',
        '========================================================',
        `Full Name : ${name.trim()}`,
        `Email     : ${email.trim()}`,
        `Phone     : ${phone.trim()}`,
        `Programme : ${cleanCourse}`,
        `Message   : ${cleanMessage}`,
        `Submitted : ${submittedAt} (IST)`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #d1d5db; border-radius: 10px; overflow: hidden;">
          <div style="background-color: #27442B; color: #ffffff; padding: 18px 24px;">
            <h2 style="margin: 0; font-size: 18px;">GTN College of Pharmacy – New Enquiry</h2>
            <p style="margin: 4px 0 0; font-size: 12px; color: #CBE0B9;">Website Admission &amp; General Enquiry</p>
          </div>
          <div style="padding: 20px 24px; background-color: #ffffff; color: #1f2937;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6; font-weight: bold; width: 140px; color: #27442B;">Full Name</td>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6;">${escapeHtml(name.trim())}</td>
              </tr>
              <tr>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #27442B;">Email</td>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6;"><a href="mailto:${escapeHtml(email.trim())}" style="color: #27442B;">${escapeHtml(email.trim())}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #27442B;">Phone</td>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6;"><a href="tel:${escapeHtml(phone.trim())}" style="color: #27442B;">${escapeHtml(phone.trim())}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #27442B;">Programme</td>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6;">${escapeHtml(cleanCourse)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6; font-weight: bold; vertical-align: top; color: #27442B;">Message</td>
                <td style="padding: 10px 8px; border-bottom: 1px solid #f3f4f6; white-space: pre-line;">${escapeHtml(cleanMessage)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 8px; font-weight: bold; color: #27442B;">Submitted (IST)</td>
                <td style="padding: 10px 8px; color: #4b5563;">${escapeHtml(submittedAt)}</td>
              </tr>
            </table>
          </div>
          <div style="background-color: #f9fafb; padding: 12px 24px; font-size: 12px; color: #6b7280; text-align: center;">
            Reply directly to this email to respond to ${escapeHtml(name.trim())}.
          </div>
        </div>
      `,
    })

    return res.json({ ok: true })
  } catch (err) {
    console.error('SMTP send error:', err)
    return res.status(500).json({ error: 'Failed to send enquiry email.' })
  }
})

const distDir = path.join(__dirname, 'dist')
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir))
  app.use((_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
