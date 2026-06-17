import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name.").max(120),
  email: z.email("Please enter a valid email address.").max(160),
  phone: z.string().max(80).optional().or(z.literal("")),
  companyName: z.string().max(120).optional().or(z.literal("")),
  service: z.string().min(2, "Please choose a service."),
  budget: z.string().max(120).optional().or(z.literal("")),
  message: z.string().min(20, "Please share at least 20 characters.").max(4000),
  consent: z.boolean().refine((value) => value, "Consent is required."),
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const envSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_SECURE: z.coerce.boolean().default(false),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_FROM_EMAIL: z.email(),
  CONTACT_RECEIVER_EMAIL: z.email(),
});
