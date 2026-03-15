import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
const PORT = process.env.CONTACT_API_PORT ?? 3001;

app.use(cors({ origin: true }));
app.use(express.json());

const requiredEnv = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_TO_EMAIL'];
const missing = requiredEnv.filter((key) => !process.env[key]);
if (missing.length) {
  console.warn(
    `[contact-api] Missing env: ${missing.join(', ')}. Set them to send real emails. Using mock transport until then.`
  );
}

function createTransport() {
  if (missing.length > 0) {
    return {
      sendMail: async (options) => {
        console.log('[contact-api] Mock sendMail:', { to: options.to, subject: options.subject });
        return { messageId: 'mock-' + Date.now() };
      }
    };
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

const transporter = createTransport();
const toEmail = process.env.CONTACT_TO_EMAIL || 'admin@saflink.net';

function validateBody(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const phone = typeof body?.phone === 'string' ? body.phone.trim() : undefined;
  if (!name || name.length < 2) return { ok: false, message: 'Name is required (min 2 characters)' };
  if (!email) return { ok: false, message: 'Email is required' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: 'Invalid email' };
  if (!message || message.length < 10) return { ok: false, message: 'Message is required (min 10 characters)' };
  return { ok: true, data: { name, email, phone, message } };
}

app.post('/api/contact', async (req, res) => {
  const validation = validateBody(req.body);
  if (!validation.ok) {
    return res.status(400).json({ success: false, message: validation.message });
  }
  const { name, email, phone, message } = validation.data;
  const subject = `Contact Form: ${name}`;
  const text =
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone ?? 'Not provided'}\n\nMessage:\n${message}`;
  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone ?? 'Not provided')}</p>
    <h3>Message</h3>
    <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
  `;
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
      to: toEmail,
      replyTo: email,
      subject,
      text,
      html
    });
    res.json({ success: true, message: 'Email sent successfully' });
  } catch (err) {
    console.error('[contact-api] Send failed:', err);
    res.status(500).json({
      success: false,
      message: err?.message ?? 'Failed to send email'
    });
  }
});

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

app.listen(PORT, () => {
  console.log(`[contact-api] Listening on http://localhost:${PORT}`);
});
