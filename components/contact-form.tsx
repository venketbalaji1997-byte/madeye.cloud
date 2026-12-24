"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState, type FormEvent } from "react";
import { services } from "@/lib/content";

export function ContactForm({ email }: { email?: string }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (name: string) => String(fields.get(name) ?? "").trim();
    if (value("name").length < 2 || value("business").length < 2 || value("description").length < 10) {
      setStatus("Enter your name, business name, and a project description of at least 10 characters.");
      return;
    }
    const text = [
      `Name: ${value("name")}`, `Business: ${value("business")}`, `Email: ${value("email")}`,
      `Phone: ${value("phone") || "Not provided"}`, `Website type: ${value("type")}`, "", value("description"),
    ].join("\n");
    setDraft(text);
    setStatus("Your enquiry draft is ready.");
  }
  return <form className="contact-form" onSubmit={prepare} onChange={() => { setDraft(""); setStatus(""); }}>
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
    <button className="button button-dark" type="submit">Prepare enquiry <ArrowRight size={17} /></button>
    <div role="status" className="form-status">{status}</div>
    {draft && <div className="draft-actions">
      <label>Enquiry draft<textarea readOnly rows={6} value={draft} /></label>
      <button type="button" className="button button-outline" onClick={async () => {
        try { await navigator.clipboard.writeText(draft); setStatus("Enquiry draft copied."); }
        catch { setStatus("Copy access is unavailable. Select and copy the draft below."); }
      }}>{status === "Enquiry draft copied." ? <Check size={16} /> : <Copy size={16} />} Copy draft</button>
      {email && <a className="button button-outline" href={`mailto:${email}?subject=Website%20enquiry&body=${encodeURIComponent(draft)}`}>Open email app <ArrowRight size={16} /></a>}
    </div>}
  </form>;
}
