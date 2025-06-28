import { VercelRequest, VercelResponse } from '@vercel/node';
import { ServerClient } from 'postmark';

const postmark = new ServerClient(process.env.POSTMARK_API_KEY!);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    await postmark.sendEmail({
      From: 'info@wnpventures.com',
      To: 'info@wnpventures.com',
      Subject: `New Contact from ${name}`,
      TextBody: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      MessageStream: 'transactional',
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Postmark error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}