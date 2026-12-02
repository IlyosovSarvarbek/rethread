import type { Metadata } from "next";
import { Accordion, Action, PageIntro } from "@/components/ui/editorial";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Frequently asked questions" };

const questions = [
  ["Are the catalogue pieces available to buy?", "Products, prices and availability are illustrative. The studio will confirm the availability of real pieces directly before accepting any order."],
  ["How do I order a product?", "Choose a piece and prepare its order message. When a studio account is configured, Order via Telegram opens a draft. Review the draft and send it yourself."],
  ["Can I personalize clothing I already own?", "Yes, that is part of the studio concept. Use the transformation page to describe your garment, your preferred colors, and any details you want to keep."],
  ["What kinds of repairs can I ask for?", "Ask about worn seams, holes, visible mending and fit adjustments. The options depend on the garment and its condition."],
  ["What should I bring to a workshop?", "Each workshop lists materials to bring, the skills covered and an illustrative price. The proposed sessions are designed for beginners."],
  ["How does payment and delivery work?", "The studio would confirm price, payment, pickup or delivery in Telegram before accepting an order. Arrangements and rates are pending."],
  ["How do I join #MySecondStory?", "Pick a meaningful garment and prepare a message with its story. You can add a photo in Telegram. Sharing a story does not grant permission to publish it."],
];

export default function Faq() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Studio information" title="GOOD QUESTIONS.">
        A few things to know about shopping, transforming and making with RE:THREAD.
      </PageIntro>
      <div className="info-slab">{questions.map(([question, answer]) => <Accordion key={question} title={question}>{answer}</Accordion>)}</div>
      <div className="actions"><Action href="/contact">Ask the studio</Action></div>
    </div>
  );
}
