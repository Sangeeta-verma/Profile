import nodemailer from 'nodemailer';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const service = typeof body?.service === 'string' ? body.service.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return { error: 'Please enter your name (2–120 characters).' };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    return { error: 'Please enter a valid email address.' };
  }
  if (message.length < 15 || message.length > 5000) {
    return { error: 'Please enter a project message (15–5000 characters).' };
  }

  return { data: { name, email, message, service } };
}

export function isSmtpConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function handleContactRequest(body) {
  const validation = validateContactPayload(body);
  if (validation.error) {
    return { status: 400, body: { error: validation.error } };
  }

  if (!isSmtpConfigured()) {
    return {
      status: 503,
      body: {
        error:
          'SMTP credentials are not configured yet on the server. Please use direct email while SMTP_USER and SMTP_PASS are set up.',
      },
    };
  }

  const { name, email, message, service } = validation.data;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'vermasangita768@gmail.com';
  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
  const subject = service
    ? `Portfolio Inquiry (${service}) from ${name}`
    : `Portfolio Inquiry from ${name}`;

  const textBody = [
    'New portfolio contact inquiry',
    `Name: ${name}`,
    `Email: ${email}`,
    service ? `Service Topic: ${service}` : null,
    '',
    'Message:',
    message,
  ]
    .filter(Boolean)
    .join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #171717; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #ff6b35;">New Portfolio Inquiry</h2>
      <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      ${service ? `<p style="margin: 4px 0;"><strong>Service Topic:</strong> ${escapeHtml(service)}</p>` : ''}
      <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
      <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromAddress}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return {
      status: 200,
      body: { ok: true, message: 'Your message has been sent successfully.' },
    };
  } catch (error) {
    console.error('Failed to send contact email:', error);
    return {
      status: 500,
      body: { error: 'Unable to send email right now. Please use direct email below.' },
    };
  }
}
