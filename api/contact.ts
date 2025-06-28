import { NextRequest, NextResponse } from "next/server";
import { ServerClient } from "postmark";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      console.warn("Missing fields:", { name, email, message });
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const postmarkApiKey = process.env.POSTMARK_API_KEY;
    if (!postmarkApiKey) {
      console.error("POSTMARK_API_KEY is not defined");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const postmark = new ServerClient(postmarkApiKey);

    const sendResult = await postmark.sendEmail({
      From: "info@wnpventures.com",
      To: "info@wnpventures.com",
      Subject: `New Contact from ${name}`,
      TextBody: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      MessageStream: "transactional",
    });

    console.log("Postmark send result:", sendResult);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API crashed:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}