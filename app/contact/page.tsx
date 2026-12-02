import type { Metadata } from "next";
import InquiryForm from "@/components/inquiry/inquiry-form";
import { Action, PageIntro } from "@/components/ui/editorial";
import { site } from "@/lib/site";
import { telegramUrl } from "@/lib/telegram";
import "@/components/studio/studio.css";
import "@/components/inquiry/inquiry.css";

export const metadata: Metadata = { title: "Contact the studio" };

export default function Contact() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Contact the studio" title="LET’S TALK THREADS.">
        Ask about a piece, repairs, personalization, workshops or a creative collaboration.
      </PageIntro>
      <div className="studio-split equal">
        <div className="studio-copy">
          <h2>Start a Telegram inquiry.</h2>
          <InquiryForm subject="I have an inquiry for the studio." fields={[
            { name: "topic", label: "Topic", options: ["Product or delivery", "Customization or repair", "Workshops", "Student offers", "Collaboration", "Something else"], required: true },
            { name: "message", label: "Message", placeholder: "How can we help?", required: true },
          ]} />
        </div>
        <section className="info-slab">
          <h2>Studio details</h2>
          <p>{site.location || "Studio location to be confirmed."}</p>
          <p>{site.hours || "Opening hours to be confirmed."}</p>
          {site.email && <p>Email <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a></p>}
          {!telegramUrl("") && <p>The business Telegram username is pending setup.</p>}
          <div className="actions">
            {site.instagram && <Action href={site.instagram} secondary>Instagram</Action>}
            {site.tiktok && <Action href={site.tiktok} secondary>TikTok</Action>}
            <Action href="/faq" secondary>Read common questions</Action>
          </div>
        </section>
      </div>
    </div>
  );
}
