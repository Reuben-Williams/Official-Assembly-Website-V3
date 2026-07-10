"use client";

import { FormEvent, useState } from "react";

import { submitDemoForm } from "@/lib/supabase/forms";

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");

    const formData = new FormData(form);
    const result = await submitDemoForm("newsletter_signups", {
      first_name: String(formData.get("firstName") || ""),
      last_name: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      zip_code: String(formData.get("zipCode") || ""),
      language: String(formData.get("language") || "English"),
    });

    setStatus(result.ok ? "success" : "error");
    setMessage(result.message);

    if (result.ok) {
      form.reset();
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      {!compact && (
        <div className="split-grid" style={{ gap: 16 }}>
          <div className="field">
            <label htmlFor="firstName">First name</label>
            <input id="firstName" name="firstName" autoComplete="given-name" required />
          </div>
          <div className="field">
            <label htmlFor="lastName">Last name</label>
            <input id="lastName" name="lastName" autoComplete="family-name" required />
          </div>
        </div>
      )}
      <div className="field">
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="zipCode">ZIP code</label>
        <input id="zipCode" name="zipCode" inputMode="numeric" pattern="[0-9]{5}" required />
      </div>
      <div className="field">
        <label htmlFor="language">Preferred language</label>
        <select id="language" name="language" defaultValue="English">
          <option>English</option>
          <option>Spanish</option>
        </select>
      </div>
      <button className="button" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting..." : "Subscribe"}
      </button>
      <p className="status-message" role="status">
        {message}
      </p>
    </form>
  );
}
