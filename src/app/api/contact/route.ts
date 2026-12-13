import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter at least 2 characters.";
  if (!EMAIL_PATTERN.test(email))
    fieldErrors.email = "Please enter a valid email address.";
  if (subject.length < 3)
    fieldErrors.subject = "Please enter a short subject (min 3 characters).";
  if (message.length < 10)
    fieldErrors.message = "Please enter a message of at least 10 characters.";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Validation failed.", fieldErrors },
      { status: 400 }
    );
  }

  // Option A: Real Resend email delivery if configured
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "RAWAT Portfolio <onboarding@resend.dev>";

  if (resendApiKey && contactToEmail) {
    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[RAWAT Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        const errText = await resendResponse.text();
        return NextResponse.json(
          {
            ok: false,
            error: `Email provider returned an error (${resendResponse.status}).`,
            details: errText.slice(0, 200),
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          status: "sent",
          provider: "resend",
          message: "Your message has been delivered successfully.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Network error while contacting the configured mail service.",
        },
        { status: 502 }
      );
    }
  }

  // Option B: Real Webhook integration if configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          source: "rawat-portfolio",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: `Configured webhook rejected the request (${webhookResponse.status}).`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          status: "sent",
          provider: "webhook",
          message: "Your message has been submitted successfully.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Failed to reach configured contact webhook.",
        },
        { status: 502 }
      );
    }
  }

  // Honest response when no backend delivery service is configured (no fake success)
  return NextResponse.json(
    {
      ok: false,
      status: "unconfigured",
      error:
        "Automated email delivery is not configured on this server yet. Configure RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL in .env.local, or reach out directly via Instagram or your email client.",
    },
    { status: 503 }
  );
}
