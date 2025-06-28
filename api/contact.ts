// api/contact.ts (Vercel-compatible)
import type { VercelRequest, VercelResponse } from '@vercel/node';
import postmark from 'postmark';

const client = new postmark.ServerClient(process.env.POSTMARK_API_KEY!);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    await client.sendEmail({
      From: "info@wnpventures.com",
      To: "info@wnpventures.com",
      Subject: `New Contact from ${name}`,
      TextBody: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      MessageStream: "transactional",
    });

    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error("Postmark Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}