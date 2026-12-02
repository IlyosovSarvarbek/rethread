"use client";

import { useState } from "react";
import { MessagePreview, TelegramAction, TelegramNote } from "@/components/inquiry/message";
import { orderMessage, telegramUrl } from "@/lib/telegram";

export default function ProductOrder({ name, id, price, personalization }: {
  name: string;
  id: string;
  price: string;
  personalization: string;
}) {
  const [addInitials, setAddInitials] = useState(false);
  const [initials, setInitials] = useState("");
  const message = orderMessage({ name, id }, addInitials ? initials : "");
  const label = "Order via Telegram";

  return (
    <div className="product-order" id="order">
      {personalization && (
        <fieldset className="personalization-options">
          <legend className="eyebrow">Personalization (optional)</legend>
          <p>{personalization}</p>
          <div className="actions">
            <button type="button" className="chip" aria-pressed={!addInitials} onClick={() => setAddInitials(false)}>As shown</button>
            <button type="button" className="chip" aria-pressed={addInitials} onClick={() => setAddInitials(true)}>Add initials</button>
          </div>
          {addInitials && <label>Initials<input type="text" maxLength={8} value={initials} onChange={(event) => setInitials(event.target.value)} placeholder="e.g. A.K." /></label>}
        </fieldset>
      )}
      <TelegramAction message={message} label={label} />
      <TelegramNote message={message} />
      <MessagePreview message={message} title="Pre-filled Telegram message" />
      <div className="mobile-order">
        <span><small className="eyebrow">{id}</small><strong>{price}</strong></span>
        {telegramUrl(message) ? <TelegramAction message={message} label={label} /> : <a className="button" href="#order">View order draft</a>}
      </div>
    </div>
  );
}
