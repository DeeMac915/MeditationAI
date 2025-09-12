import express from 'express';
import { Resend } from 'resend';
const router = express.Router();

console.log('sendEmail.js: Router module loaded');

const resendKey = process.env.RESEND_API_KEY;
const EMAIL_FROM = process.env.EMAIL_FROM || 'onboarding@resend.dev';

console.log('sendEmail.js: Environment variables loaded');
console.log('sendEmail.js: RESEND_API_KEY present:', !!resendKey);
console.log('sendEmail.js: EMAIL_FROM:', EMAIL_FROM);

router.post('/api/send-email', async (req, res) => {
  console.log('sendEmail.js: POST /api/send-email route hit');
  console.log('sendEmail.js: Request body:', JSON.stringify(req.body, null, 2));
  console.log('sendEmail.js: Request headers:', JSON.stringify(req.headers, null, 2));
  
  try {
    const { downloadUrl, to } = req.body || {};
    console.log('sendEmail.js: Extracted values - to:', to, 'downloadUrl:', downloadUrl);
    
    if (!downloadUrl || !to) {
      console.log('sendEmail.js: Missing required fields - returning 400');
      return res.status(400).json({ error: 'to and downloadUrl required' });
    }

    if (!resendKey) {
      // Dev fallback: just log the email instead of sending
      console.log('sendEmail.js: No RESEND_API_KEY - using dev mode');
      console.log('[send-email:dev]', { to, from: EMAIL_FROM, downloadUrl });
      const response = { ok: true, dev: true };
      console.log('sendEmail.js: Returning dev response:', response);
      return res.json(response);
    }

    console.log('sendEmail.js: RESEND_API_KEY present - attempting to send email');
    const resend = new Resend(resendKey);
    console.log('sendEmail.js: Resend client created');
    
    const emailData = {
      from: EMAIL_FROM,
      to,
      subject: 'Your meditation',
      html: `<p>Your audio is ready: <a href="${downloadUrl}">Download</a></p>`,
    };
    console.log('sendEmail.js: Email data prepared:', JSON.stringify(emailData, null, 2));
    
    console.log('sendEmail.js: Calling resend.emails.send...');
    const r = await resend.emails.send(emailData);
    console.log('sendEmail.js: Resend response:', JSON.stringify(r, null, 2));

    if (r.error) {
      console.log('sendEmail.js: Resend returned error - returning 502');
      console.log('sendEmail.js: Error details:', r.error);
      return res.status(502).json({ error: r.error.message });
    }
    
    const successResponse = { ok: true };
    console.log('sendEmail.js: Email sent successfully - returning:', successResponse);
    res.json(successResponse);
  } catch (e) {
    console.error('sendEmail.js: Exception caught:', e);
    console.error('sendEmail.js: Exception stack:', e.stack);
    console.error('sendEmail.js: Exception name:', e.name);
    console.error('sendEmail.js: Exception message:', e.message);
    const errorResponse = { error: String(e) };
    console.log('sendEmail.js: Returning error response:', errorResponse);
    res.status(500).json(errorResponse);
  }
});

console.log('sendEmail.js: Router configured with POST /api/send-email route');

export default router;