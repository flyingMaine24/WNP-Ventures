import { NextRequest, NextResponse } from "next/server";
import { ServerClient } from "postmark";

const postmark = new ServerClient(process.env.POSTMARK_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await postmark.sendEmail({
      From: "info@wnpventures.com",           // Verified sender
      To: "info@wnpventures.com",             // Receiver (could also forward to another inbox)
      Subject: `New Contact from ${name}`,
      TextBody: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      MessageStream: "transactional",         // ✅ You're using the transactional stream
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error in /api/contact:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}