import { describe, expect, it } from "vitest";
import { contactSchema, envSchema } from "@/lib/contact";

describe("contact validation", () => {
  it("accepts a valid contact request", () => {
    const parsed = contactSchema.safeParse({
      fullName: "Project Lead",
      email: "lead@example.com",
      service: "Custom Software Development",
      message: "We would like to discuss a serious platform build with Tavrix LLC.",
      consent: true,
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects honeypot spam and short messages", () => {
    const parsed = contactSchema.safeParse({
      fullName: "A",
      email: "bad",
      service: "",
      message: "short",
      consent: false,
      website: "bot",
    });
    expect(parsed.success).toBe(false);
  });

  it("validates required SMTP environment variables", () => {
    const parsed = envSchema.safeParse({
      SMTP_HOST: "smtp.example.com",
      SMTP_PORT: "587",
      SMTP_SECURE: "false",
      SMTP_USER: "user",
      SMTP_PASSWORD: "pass",
      SMTP_FROM_EMAIL: "info@example.com",
      CONTACT_RECEIVER_EMAIL: "receiver@example.com",
    });
    expect(parsed.success).toBe(true);
  });
});
