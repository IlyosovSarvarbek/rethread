import type { Metadata } from "next";
import { Action, PageIntro } from "@/components/ui/editorial";
import { site } from "@/lib/site";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Demonstration terms" };

export default function Terms() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Demonstration information" title="TERMS.">{site.notice}</PageIntro>
      <div className="info-slab">
        <h2>Catalogue and services</h2>
        <p>Images and stories illustrate proposed designs. Workshop dates, repair estimates, product availability and studio details are subject to confirmation.</p>
        <h2>Orders and inquiries</h2>
        <p>Preparing an inquiry does not reserve a product or book a workshop. The studio would agree the price, delivery and any service scope with you before accepting an order.</p>
        <h2>Pending studio policies</h2>
        <p>Formal sales terms, returns, cancellation policies and business details are to be confirmed before launch.</p>
      </div>
      <div className="actions"><Action href="/contact" secondary>Ask a question</Action></div>
    </div>
  );
}
