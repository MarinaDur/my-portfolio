"use server";

import { Resend } from "resend";
import { ELAPSED, HONEYPOT, MIN_FILL_MS, NEEDS } from "./needs";

export type ContactField = "name" | "email" | "website" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  /** Echoed back on failure so the visitor doesn't lose what they typed. */
  values?: { name: string; email: string; website: string; message: string; needs: string[] };
};

// Same reply for real and caught submissions, so bots can’t tell the difference.
const SENT: ContactState = { status: "success", message: "Got it — thanks! I’ll get back to you soon." };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Bot checks. Both pretend to succeed, so bots get no hint they were caught.
  // 1) Honeypot: real visitors never see this field, bots tend to fill it in.
  if (formData.get(HONEYPOT)) return SENT;
  // 2) Too fast to be human. Missing (no JavaScript) is allowed, so the form still works without it.
  const elapsed = formData.get(ELAPSED);
  if (elapsed !== null && Number(elapsed) < MIN_FILL_MS) return SENT;

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    website: String(formData.get("website") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    needs: formData.getAll("need").map(String).filter((need) => NEEDS.includes(need)),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Please tell me your name";
  else if (values.name.length > 100) errors.name = "That name is a bit long";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email";
  if (values.website.length > 300) errors.website = "That link is a bit long";
  if (!values.message) errors.message = "Tell me a little about the project";
  else if (values.message.length > 5000) errors.message = "Please keep it under 5000 characters";
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL");
    return { status: "error", message: "Couldn’t send your message. Please try again later.", values };
  }

  const resend = new Resend(apiKey);
  const details = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Website: ${values.website || "—"}`,
    `Needs help with: ${values.needs.join(", ") || "—"}`,
    "",
    values.message,
  ].join("\n");

  const inquiry: Email = {
    from: process.env.CONTACT_FROM_EMAIL ?? DEFAULT_FROM,
    to,
    replyTo: values.email,
    subject: `New project inquiry from ${values.name}`,
    text: details,
  };

  // One retry covers short outages and rate limits.
  let failure = await trySend(resend, inquiry);
  if (failure) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    failure = await trySend(resend, inquiry);
  }

  if (failure) {
    console.error("Contact form email failed:", failure, values);
    await alertOwner(resend, to, failure, details, values.email);
    return {
      status: "error",
      message: "Couldn’t send your message — sorry! Please try again in a minute, or message me on LinkedIn.",
      values,
    };
  }

  return SENT;
}

type Email = { from: string; to: string; replyTo: string; subject: string; text: string };

const DEFAULT_FROM = "Portfolio <onboarding@resend.dev>";

/** Sends an email and returns why it failed, or null if it was sent. */
async function trySend(resend: Resend, email: Email): Promise<string | null> {
  try {
    const { error } = await resend.emails.send(email);
    return error ? `${error.name}: ${error.message}` : null;
  } catch (err) {
    return err instanceof Error ? `${err.name}: ${err.message}` : String(err);
  }
}

/**
 * Tells the site owner a message didn't go through, with the reason and the visitor's message so they can follow up.
 * Sent from Resend's own address, so it still arrives if CONTACT_FROM_EMAIL is what broke.
 * If even this fails (e.g. a bad API key or the daily limit), the details are in the Vercel logs.
 */
async function alertOwner(resend: Resend, to: string, reason: string, details: string, visitorEmail: string) {
  const failure = await trySend(resend, {
    from: DEFAULT_FROM.replace("Portfolio", "Portfolio alerts"),
    to,
    replyTo: visitorEmail,
    subject: "⚠️ Your contact form failed to send a message",
    text: [
      "Someone tried to contact you through marinadurmishov.com, but the message couldn’t be sent (it was tried twice).",
      "",
      `Reason: ${reason}`,
      `Time: ${new Date().toISOString()}`,
      "",
      "They saw an error and were asked to try again. Here’s what they wrote — hit Reply to answer them directly:",
      "",
      details,
    ].join("\n"),
  });
  if (failure) console.error("The failure alert could not be sent either:", failure);
}
