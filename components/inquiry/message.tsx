"use client";

import { ArrowUpRight, Copy, Send } from "lucide-react";
import { useState } from "react";
import { telegramUrl } from "@/lib/telegram";

export function TelegramAction({ message, label = "Continue to Telegram" }: { message: string; label?: string }) {
  const url = telegramUrl(message);
  const content = <><Send size={16} aria-hidden="true" /> {label} <ArrowUpRight size={16} aria-hidden="true" /></>;

  return url
    ? <a href={url} className="button telegram-action" target="_blank" rel="noopener noreferrer">{content}</a>
    : <button type="button" className="button telegram-action" disabled>{content}</button>;
}

export function MessagePreview({ message, title = "Prepared Telegram message" }: { message: string; title?: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied.");
    } catch {
      setStatus("Select and copy the message from the preview.");
    }
  }

  return (
    <div className="message-preview">
      <p className="eyebrow">{title}</p>
      <p className="message-text">{message}</p>
      <div className="message-copy-row">
        <button type="button" className="text-link" onClick={copy}><Copy size={14} aria-hidden="true" /> Copy message</button>
        <span role="status">{status}</span>
      </div>
    </div>
  );
}

export function TelegramNote({ message }: { message: string }) {
  return <p className="telegram-note">{telegramUrl(message) ? "Review your draft in Telegram and send it when you’re ready." : "The studio’s Telegram account hasn’t been configured yet. You can still preview and copy your draft."}</p>;
}
