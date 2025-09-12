import express from 'express';
const router = express.Router();

console.log('sendSms.js: Router module loaded');

router.post('/api/send-sms', async (req, res) => {
  console.log('sendSms.js: POST /api/send-sms route hit');
  console.log('sendSms.js: Request body:', JSON.stringify(req.body, null, 2));
  console.log('sendSms.js: Request headers:', JSON.stringify(req.headers, null, 2));
  console.log('sendSms.js: Request method:', req.method);
  console.log('sendSms.js: Request URL:', req.url);
  console.log('sendSms.js: Request path:', req.path);

  try {
    console.log('sendSms.js: Entering try block');
    const { phone, downloadUrl } = req.body || {};
    console.log('sendSms.js: Extracted values - phone:', phone, 'downloadUrl:', downloadUrl);
    console.log('sendSms.js: req.body type:', typeof req.body);
    console.log('sendSms.js: req.body exists:', !!req.body);

    if (!phone || !downloadUrl) {
      console.log('sendSms.js: Missing required fields - phone present:', !!phone, 'downloadUrl present:', !!downloadUrl);
      console.log('sendSms.js: Returning 400 error');
      return res.status(400).json({ error: 'phone and downloadUrl required' });
    }

    console.log('sendSms.js: All required fields present, proceeding with SMS stub');
    // Stub: just log for now. Later: integrate Twilio
    console.log('[send-sms:stub]', { phone, downloadUrl });
    
    const response = { ok: true, stub: true };
    console.log('sendSms.js: Preparing response:', JSON.stringify(response, null, 2));
    console.log('sendSms.js: Sending response...');
    res.json(response);
    console.log('sendSms.js: Response sent successfully');
  } catch (e) {
    console.error('sendSms.js: Exception caught:', e);
    console.error('sendSms.js: Exception name:', e.name);
    console.error('sendSms.js: Exception message:', e.message);
    console.error('sendSms.js: Exception stack:', e.stack);
    const errorResponse = { error: String(e) };
    console.log('sendSms.js: Sending error response:', JSON.stringify(errorResponse, null, 2));
    res.status(500).json(errorResponse);
  }
});

console.log('sendSms.js: Router configured with POST /api/send-sms route');

export default router;