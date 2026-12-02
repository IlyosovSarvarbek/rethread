import type { Metadata } from "next";
import { Action, PageIntro } from "@/components/ui/editorial";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Privacy information" };

export default function Privacy() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Demonstration information" title="PRIVACY.">How this student business concept handles draft inquiries and external links.</PageIntro>
      <div className="info-slab">
        <h2>Drafts on this website</h2>
        <p>Inquiry forms prepare a message in your browser. This site has no accounts, checkout or file uploads. Drafts are held on the page until you navigate away or refresh.</p>
        <h2>Telegram and social media</h2>
        <p>When you choose to continue to Telegram, the prepared text is included in the link. Telegram handles information under its own privacy terms. Review the message before sharing personal information, and send photos only if you choose.</p>
        <h2>Campaign permission</h2>
        <p>Sharing a story or photo with the studio does not give permission to publish it. Public sharing would require separate permission.</p>
        <p>Final business privacy and retention details are pending launch.</p>
      </div>
      <div className="actions"><Action href="/contact" secondary>Ask a privacy question</Action></div>
    </div>
  );
}
