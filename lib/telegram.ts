import { site } from "./site";

export function telegramUrl(message: string, username = site.telegram): string | null {
  const handle = username.trim().replace(/^@/, "");
  if (!/^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(handle)) return null;

  const url = new URL(`https://t.me/${handle}`);
  url.searchParams.set("text", message);
  return url.toString();
}

export function orderMessage(product: { name: string; id: string }, initials = "") {
  const personalization = initials.trim() ? `\nPersonalization: embroidered initials ${initials.trim()}` : "";
  return `Hello, RE:THREAD!

I would like to place an order for the following product:

Product: ${product.name}
Product ID: ${product.id}${personalization}

Could you please confirm its availability and provide information regarding payment and delivery?

Thank you!`;
}

export function inquiryMessage(subject: string, fields: Array<[string, string]>) {
  const lines = fields.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
  return ["Hello, RE:THREAD!", subject, lines.join("\n"), "Thank you!"].filter(Boolean).join("\n\n");
}
