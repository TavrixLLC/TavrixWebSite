"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactFormData } from "@/lib/contact";
import { services } from "@/data/services";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { consent: false, website: "" },
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("idle");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      setStatus("error");
      setMessage(body.error ?? "The message could not be sent. Please try again later.");
      return;
    }
    setStatus("success");
    setMessage("Your message was received. Tavrix LLC will reply using the contact details provided.");
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>
      <Field label="Full name" error={errors.fullName?.message}>
        <input {...register("fullName")} className="field" autoComplete="name" />
      </Field>
      <Field label="Email address" error={errors.email?.message}>
        <input {...register("email")} className="field" type="email" autoComplete="email" />
      </Field>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Phone number (optional)" error={errors.phone?.message}>
          <input {...register("phone")} className="field" autoComplete="tel" />
        </Field>
        <Field label="Company name (optional)" error={errors.companyName?.message}>
          <input {...register("companyName")} className="field" autoComplete="organization" />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Service of interest" error={errors.service?.message}>
          <select {...register("service")} className="field bg-white">
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Estimated project type or budget (optional)" error={errors.budget?.message}>
          <select {...register("budget")} className="field bg-white">
            <option value="">Select an option</option>
            <option>Consultation / discovery</option>
            <option>Small project</option>
            <option>Medium platform</option>
            <option>Large or phased platform</option>
            <option>Maintenance and support</option>
          </select>
        </Field>
      </div>
      <Field label="Message" error={errors.message?.message}>
        <textarea {...register("message")} className="field min-h-36 resize-y" />
      </Field>
      <label className="flex gap-3 text-sm text-slate-700">
        <input type="checkbox" {...register("consent")} className="mt-1 h-4 w-4 rounded border-slate-300" />
        <span>I consent to Tavrix LLC using this information to respond to my inquiry.</span>
      </label>
      {errors.consent?.message ? <p className="text-sm text-red-600">{errors.consent.message}</p> : null}
      <button type="submit" disabled={isSubmitting} className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70">
        {isSubmitting ? <Loader2 aria-hidden="true" className="animate-spin" size={18} /> : <Send aria-hidden="true" size={18} />}
        Send message
      </button>
      {status !== "idle" ? <p className={status === "success" ? "text-sm text-emerald-700" : "text-sm text-red-700"}>{message}</p> : null}
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-800">
      <span>{label}</span>
      {children}
      {error ? <span className="text-sm font-normal text-red-600">{error}</span> : null}
    </label>
  );
}
