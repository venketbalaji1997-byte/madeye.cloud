"use client";

import { useRef, useState, type FormEvent } from "react";
import { services } from "@/lib/content";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const [draft, setDraft] = useState("");
  const inFlight = useRef(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const enquiryDraft = [
      `Name: ${fields.name}`, `Business: ${fields.business}`, `Email: ${fields.email}`,
      `Phone: ${fields.phone || "Not provided"}`, `Website type: ${fields.type}`, "", fields.description,
    ].join("\n");
    inFlight.current = true;
    setPending(true);
    setError(false);
    setDraft("");
    setStatus("Sending your enquiry…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await response.json() as { message: string };
      setError(!response.ok);
      setStatus(data.message);
      if (response.ok) form.reset();
      if (response.status >= 500) setDraft(enquiryDraft);
    } catch {
      setError(true);
      setDraft(enquiryDraft);
      setStatus("Your enquiry could not be sent. Please try again.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return <form className="contact-form" action="/api/contact" method="post" onSubmit={send} aria-busy={pending}
    onChange={() => { if (!inFlight.current) { setStatus(""); setDraft(""); } }}>
    <fieldset disabled={pending}>
      <div hidden aria-hidden="true"><label>Company website<input name="companySite" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="fields two-fields">
      <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Alex Morgan" /></label>
      <label>Business name<input name="business" autoComplete="organization" required minLength={2} maxLength={120} placeholder="Your business" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
      <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Include your area code" /></label>
    </div>
    <label>What kind of website do you need?<select name="type" defaultValue="" required>
      <option value="" disabled>Select a website type</option>{services.map(({ title }) => <option key={title}>{title}</option>)}<option>I’m still deciding</option>
    </select></label>
    <label>Tell us about your project<textarea name="description" rows={5} minLength={10} maxLength={2000} required placeholder="What does your business do, and what should your site help customers do?" /></label>
    <button className="button button-dark" type="submit">{pending ? "Sending…" : "Send enquiry"}</button>
    </fieldset>
    <p role="status" className="form-status" data-error={error}>{status}</p>
    {draft && <div className="contact-draft">
      <label>Keep a copy of your enquiry<textarea readOnly rows={5} value={draft} /></label>
      <button type="button" className="button button-outline" onClick={async () => {
        try {
          await navigator.clipboard.writeText(draft);
          setError(false);
          setStatus("Enquiry copied.");
        } catch {
          setStatus("Select the draft to copy it.");
        }
      }}>Copy enquiry</button>
    </div>}
  </form>;
}
