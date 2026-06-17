import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import { contactSchema, envSchema } from "@/lib/contact";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const limited = rateLimit(ip);
  if (!limited.allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const payload = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact request.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const env = envSchema.safeParse(process.env);
  if (!env.success) {
    return NextResponse.json({ error: "Contact email is not configured on the server." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: env.data.SMTP_HOST,
    port: env.data.SMTP_PORT,
    secure: env.data.SMTP_SECURE,
    auth: { user: env.data.SMTP_USER, pass: env.data.SMTP_PASSWORD },
  });

  const data = parsed.data;
  await transporter.sendMail({
    from: env.data.SMTP_FROM_EMAIL,
    to: env.data.CONTACT_RECEIVER_EMAIL,
    replyTo: data.email,
    subject: `New Tavrix LLC inquiry from ${data.fullName}`,
    text: [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Company: ${data.companyName || "Not provided"}`,
      `Service: ${data.service}`,
      `Budget/type: ${data.budget || "Not provided"}`,
      "",
      data.message,
    ].join("\n"),
  });

  return NextResponse.json({ ok: true });
}
