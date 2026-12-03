import 'dotenv/config'
import crypto from 'node:crypto'
import dns from 'node:dns'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

dns.setDefaultResultOrder('ipv4first')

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
  family: 4,
  dnsTimeout: 15000,
  connectionTimeout: 15000,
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

const GOOGLE_SHEET_ID =
  process.env.GOOGLE_SHEET_ID || '1n90Ai1W2-yUt0eQYSiAhFefeFpDxK4LoHgRdRviJOgE'
const GOOGLE_SHEET_RANGE = process.env.GOOGLE_SHEET_RANGE || 'Sheet1!A:F'

async function getGoogleAccessToken(email, rawPrivateKey) {
  const now = Math.floor(Date.now() / 1000)
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
  const claim = Buffer.from(
    JSON.stringify({
      iss: email,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  ).toString('base64url')
  const signingInput = `${header}.${claim}`
  const privateKey = rawPrivateKey.replace(/\\n/g, '\n')
  const signature = crypto.sign('RSA-SHA256', Buffer.from(signingInput), privateKey).toString('base64url')

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${signingInput}.${signature}`,
    }),
  })
  if (!tokenRes.ok) {
    throw new Error(`Google OAuth error ${tokenRes.status}: ${await tokenRes.text()}`)
  }
  const { access_token: accessToken } = await tokenRes.json()
  return accessToken
}

async function saveEnquiryToGoogleSheet(row) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim()
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...row, sheetId: GOOGLE_SHEET_ID }),
    })
    if (!res.ok) {
      throw new Error(`Google Sheets webhook error ${res.status}: ${await res.text()}`)
    }
    return true
  }

  const saEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim()
  const saKey = process.env.GOOGLE_PRIVATE_KEY?.trim()
  if (saEmail && saKey) {
    const token = await getGoogleAccessToken(saEmail, saKey)
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      GOOGLE_SHEET_ID
    )}/values/${encodeURIComponent(GOOGLE_SHEET_RANGE)}:append?valueInputOption=USER_ENTERED`
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [[row.submittedAt, row.name, row.email, row.phone, row.course, row.message]],
      }),
    })
    if (!res.ok) {
      throw new Error(`Google Sheets API error ${res.status}: ${await res.text()}`)
    }
    return true
  }

  console.warn('Google Sheets not configured (set GOOGLE_SHEETS_WEBHOOK_URL or service account env vars).')
  return false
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

    const mailInfo = await transporter.sendMail({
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
    console.log('Enquiry email sent:', {
      messageId: mailInfo.messageId,
      accepted: mailInfo.accepted,
      response: mailInfo.response,
    })

    let sheetSaved = false
    try {
      sheetSaved = await saveEnquiryToGoogleSheet({
        submittedAt,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        course: cleanCourse,
        message: cleanMessage,
      })
    } catch (sheetErr) {
      console.error('Google Sheets save error:', sheetErr)
    }

    return res.json({ ok: true, sheetSaved })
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
