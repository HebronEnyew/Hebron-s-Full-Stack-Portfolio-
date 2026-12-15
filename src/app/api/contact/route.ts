import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY in environment variables");
      return NextResponse.json(
        { error: "Server missing RESEND_API_KEY. Check .env.local and restart dev server." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { fullName, email, phone, message } = await req.json();

    if (!fullName?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["hebronenyeww@gmail.com"],
      replyTo: email.trim(),
      subject: `New Portfolio Message from ${fullName.trim()}`,
      text: [
        `Name: ${fullName.trim()}`,
        `Email: ${email.trim()}`,
        `Phone: ${phone?.trim() || "Not provided"}`,
        "",
        "Message:",
        message.trim(),
      ].join("\n"),
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to deliver email." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("Contact route crash:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Something went wrong sending your message." },
      { status: 500 }
    );
  }
}