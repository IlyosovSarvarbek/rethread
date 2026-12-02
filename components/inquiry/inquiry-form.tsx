"use client";

import { useState, type FormEvent } from "react";
import { MessagePreview, TelegramAction, TelegramNote } from "./message";
import { inquiryMessage } from "@/lib/telegram";

export interface InquiryField {
  name: string;
  label: string;
  options?: readonly string[];
  placeholder?: string;
  required?: boolean;
}

export default function InquiryForm({ subject, fields }: { subject: string; fields: readonly InquiryField[] }) {
  const [message, setMessage] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setMessage(inquiryMessage(subject, fields.map(({ name, label }) => [label, String(form.get(name) ?? "")])));
  }

  return (
    <div className="inquiry-box">
      <form onSubmit={prepare} onChange={() => { if (message) setMessage(""); }}>
        {fields.map(({ name, label, options, placeholder, required }) => (
          <label key={name}>
            <span>{label}{!required && <small> (optional)</small>}</span>
            {options ? (
              <select name={name} required={required} defaultValue="">
                <option value="" disabled>Choose an option</option>
                {options.map((item) => <option key={item}>{item}</option>)}
              </select>
            ) : <textarea name={name} required={required} placeholder={placeholder} maxLength={800} rows={4} />}
          </label>
        ))}
        <button className="button" type="submit">Prepare Telegram message</button>
      </form>
      {message && (
        <section className="inquiry-result" aria-label="Your message draft">
          <p className="sr-only" role="status">Your Telegram draft is ready.</p>
          <MessagePreview message={message} />
          <TelegramAction message={message} />
          <TelegramNote message={message} />
        </section>
      )}
    </div>
  );
}
