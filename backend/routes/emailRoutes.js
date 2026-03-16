import { Router } from 'express';
import { sendBulkEmail } from '../mailchimpService.js';

const router = Router();

router.post('/send-bulk-email', async (req, res) => {
  const { subject, body } = req.body;

  if (!subject || !body) {
    return res.status(400).json({ error: 'Subject and body are required.' });
  }

  try {
    const result = await sendBulkEmail(subject, body);
    res.json({ message: `Emails sent successfully to ${result.recipients} recipients.` });
  } catch (err) {
    console.error('Mailchimp error:', err?.response?.text || err.message);
    res.status(500).json({ error: err?.response?.text || 'Failed to send emails.' });
  }
});

export default router;
