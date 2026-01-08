export async function sendEmail({ to, subject, html }) {
  const from = process.env.EMAIL_FROM || 'noreply@autopilotseo.io';
  const key = process.env.RESEND_API_KEY;
  try {
    if (key) {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, html, from })
      });
      const json = await resp.json();
      return { ok: resp.ok, data: json, error: resp.ok ? null : (json.error?.message || 'Email failed') };
    }
  } catch (e) {
    console.error('[email] Resend error', e);
  }

  // SMTP fallback via Nodemailer (requires env configuration)
  const host = process.env.EMAIL_SMTP_HOST;
  const port = parseInt(process.env.EMAIL_SMTP_PORT || '587', 10);
  const user = process.env.EMAIL_SMTP_USER;
  const pass = process.env.EMAIL_SMTP_PASS;
  if (!host || !user || !pass) {
    return { ok: false, error: 'SMTP not configured' };
  }
  try {
    const { default: nodemailer } = await import('nodemailer');
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    });
    const info = await transporter.sendMail({ from, to, subject, html });
    return { ok: !!info?.messageId, data: info, error: null };
  } catch (e) {
    console.error('[email] SMTP error', e);
    return { ok: false, error: 'SMTP send failed' };
  }
}
