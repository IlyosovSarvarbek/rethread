import type { Metadata } from "next";
import InquiryForm from "@/components/inquiry/inquiry-form";
import { Action, PageIntro, Photo } from "@/components/ui/editorial";
import { services } from "@/lib/catalogue";
import "@/components/inquiry/inquiry.css";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Transform your clothes" };

export default function Transform() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Studio inquiries" title="MAKE IT YOURS.">
        Have something you no longer wear? Tell us what you have and what you’d love to see it become.
      </PageIntro>
      <div className="studio-split equal">
        <div className="studio-copy">
          <h2>Start with what you have.</h2>
          <p>Pick a creative direction below and prepare a draft. If you continue to Telegram, you can attach garment photos there.</p>
          <InquiryForm subject="I would like to discuss a garment transformation." fields={[
            { name: "garment", label: "Garment type", options: ["Denim jacket", "Jeans", "Shirt", "Bag", "Other"], required: true },
            { name: "service", label: "Desired service", options: services.map(({ name }) => name), required: true },
            { name: "direction", label: "Creative direction", options: ["Colorful patchwork", "Visible mending", "Subtle adjustments", "Personal embroidery", "Open to ideas"], required: true },
            { name: "notes", label: "Notes", placeholder: "Colors, fit or details you want to keep" },
          ]} />
        </div>
        <div className="studio-copy">
          <figure className="frame">
            <div className="photo"><Photo src="/images/stories/cut-and-stitch.webp" alt="Tailoring scissors and denim scraps arranged on a worktable" eager /></div>
            <figcaption className="eyebrow">Material study / Cut and stitch</figcaption>
          </figure>
          <h2>See what fabric can become.</h2>
          <p>Explore design studies for patchwork, reclaimed bags and ways to make old denim feel personal again.</p>
          <div className="actions"><Action href="/transformations" secondary>Explore transformations</Action></div>
        </div>
      </div>
    </div>
  );
}
