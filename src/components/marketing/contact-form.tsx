"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { caseStudies } from "@/content/case-studies";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120, "Use 120 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(30, "Use 30 characters or fewer.").optional(),
  company: z.string().trim().max(160, "Use 160 characters or fewer.").optional(),
  message: z.string().trim().min(10, "Share a short project or business challenge.").max(5000, "Use 5,000 characters or fewer."),
  website: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

type ContactFormProps = {
  className?: string;
};

export function ContactForm({ className }: ContactFormProps = {}) {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    getValues,
    setValue,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      company: "",
      email: "",
      message: "",
      name: "",
      phone: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topics: Record<string, string> = {
      "software-development": "custom software development", "ai-solutions": "AI solutions",
      "business-automation": "business automation", "cloud-devops": "cloud and DevOps",
      "digital-growth": "digital growth", "project-brief": "a new project",
      "define-change": "improving a business workflow", "repeated-approvals": "simplifying repeated approvals",
      "fragmented-records": "bringing fragmented records together",
      "growing-demand": "managing growing demand and capacity",
    };
    const key = params.get("service") || params.get("topic") || params.get("scenario") || "";
    const project = caseStudies.find(study => study.name === params.get("project"));
    const opening = project ? `I'd like to discuss a project similar to ${project.name}.` : Object.hasOwn(topics, key) ? `I'd like to discuss ${topics[key]}.` : "";
    if (opening && !getValues("message")) setValue("message", `${opening}\n\n`);
  }, [getValues, setValue]);

  async function onSubmit(values: ContactFormValues) {
    setStatus(null);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("Enquiry delivery is unavailable. Please email us directly.");
      return;
    }
    try {
      const validation = await fetch("/api/contact", { body: JSON.stringify(values), headers: { "Content-Type": "application/json" }, method: "POST" });
      if (!validation.ok) {
        setStatus((await validation.json().catch(() => null))?.error ?? "Please try again in a few minutes.");
        return;
      }
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: accessKey, subject: "New BracketDex enquiry", from_name: "BracketDex website", name: values.name, email: values.email, phone: values.phone || "Not provided", company: values.company || "Not provided", message: values.message }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setStatus("We could not send your enquiry. Please try again or email us directly.");
        return;
      }
      router.push("/thank-you");
    } catch {
      setStatus("We could not send your enquiry. Please try again or email us directly.");
    }
  }

  return (
    <form
      aria-describedby="contact-privacy-note"
      aria-labelledby="write"
      className={className}
      id="contact-form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label htmlFor="website">Website</label><Input autoComplete="off" id="website" tabIndex={-1} {...register("website")} /></div>
        <Field data-invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input aria-describedby={errors.name ? "name-error" : undefined} aria-invalid={Boolean(errors.name)} autoComplete="name" id="name" {...register("name")} />
          <FieldError errors={[errors.name]} id="name-error" />
        </Field>
        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input aria-describedby={errors.email ? "email-error" : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" id="email" type="email" {...register("email")} />
          <FieldError errors={[errors.email]} id="email-error" />
        </Field>
        <Field data-invalid={Boolean(errors.phone)}>
          <FieldLabel htmlFor="phone">Phone (optional)</FieldLabel>
          <Input aria-describedby={errors.phone ? "phone-error" : undefined} aria-invalid={Boolean(errors.phone)} autoComplete="tel" id="phone" type="tel" {...register("phone")} />
          <FieldError errors={[errors.phone]} id="phone-error" />
        </Field>
        <Field>
          <FieldLabel htmlFor="company">Company (optional)</FieldLabel>
          <Input autoComplete="organization" id="company" {...register("company")} />
        </Field>
        <Field data-invalid={Boolean(errors.message)}>
          <FieldLabel htmlFor="message">What would you like to build or fix?</FieldLabel>
          <Textarea aria-describedby={errors.message ? "message-error" : undefined} aria-invalid={Boolean(errors.message)} id="message" rows={5} placeholder="Your goal, what is hard today, and any timing." {...register("message")} />
          <FieldError errors={[errors.message]} id="message-error" />
        </Field>
        <p className="col-span-full text-sm leading-6" id="contact-privacy-note">We use your details to respond to your enquiry. Please avoid sharing passwords or sensitive information. <Link className="underline underline-offset-4" href="/privacy">Read our privacy policy</Link>.</p>
        <button aria-disabled={isSubmitting || undefined} className="btn btn-solid" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Sending…" : "Send enquiry"}
        </button>
        {status ? (
          <p aria-live="polite" className="text-sm leading-6 text-muted-foreground" role="status">
            {status}
          </p>
        ) : null}
      </FieldGroup>
    </form>
  );
}
