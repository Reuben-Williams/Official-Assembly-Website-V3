"use client";

import { FormEvent, useState } from "react";

import { submitDemoForm } from "@/lib/supabase/forms";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);

    const formData = new FormData(form);
    const result = await submitDemoForm("constituent_messages", {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      topic: String(formData.get("topic") || ""),
      neighborhood: String(formData.get("neighborhood") || ""),
      message: String(formData.get("message") || ""),
    });

    setMessage(result.message);
    setSubmitting(false);

    if (result.ok) {
      form.reset();
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="topic">Topic</label>
        <select id="topic" name="topic" defaultValue="Constituent services">
          <option>Constituent services</option>
          <option>Legislative feedback</option>
          <option>Community event invitation</option>
          <option>Press or scheduling</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="neighborhood">Neighborhood or ZIP code</label>
        <input id="neighborhood" name="neighborhood" />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required />
      </div>
      <button className="button" type="submit" disabled={submitting}>
        {submitting ? "Sending..." : "Send message"}
      </button>
      <p className="status-message" role="status">
        {message}
      </p>
    </form>
  );
}
