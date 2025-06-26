import { Client } from 'postmark';

const postmarkClient = new Client(process.env.POSTMARK_API_TOKEN || '');

interface ContactEmailData {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail(data: ContactEmailData): Promise<boolean> {
  if (!process.env.POSTMARK_API_TOKEN) {
    console.error('POSTMARK_API_TOKEN environment variable is not set');
    return false;
  }

  try {
    await postmarkClient.sendEmail({
      From: 'noreply@wnpventures.com', // This should be a verified sender in Postmark
      To: 'info@wnpventures.com',
      Subject: `New Contact Form Submission from ${data.name}`,
      HtmlBody: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Sent from WNP Ventures contact form</small></p>
      `,
      TextBody: `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Message: ${data.message}

Sent from WNP Ventures contact form
      `,
      ReplyTo: data.email,
    });

    return true;
  } catch (error) {
    console.error('Postmark email error:', error);
    return false;
  }
}