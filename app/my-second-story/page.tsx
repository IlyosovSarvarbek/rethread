import type { Metadata } from "next";
import InquiryForm from "@/components/inquiry/inquiry-form";
import { StudioCard } from "@/components/studio/editorial-grid";
import { Photo } from "@/components/ui/editorial";
import { campaign } from "@/lib/catalogue";
import "@/components/inquiry/inquiry.css";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "#MySecondStory" };

const steps = [
  "Choose something meaningful from your wardrobe.",
  "Tell its story and send a photograph through Telegram.",
  "Selected garments can be creatively transformed.",
  "With your permission, the redesign can be shared on Instagram and TikTok.",
];

export default function MySecondStory() {
  return (
    <>
      <section className="forest band campaign-banner">
        <div className="wrap">
          <div className="studio-copy">
            <p className="serif">#MySecondStory</p>
            <h1 className="display">SOME CLOTHES MEAN MORE THAN OTHERS.</h1>
            <p className="lede">An old jacket. A favourite shirt. A pair of jeans from a day you still remember. Give the things you love another chapter.</p>
            <div className="actions"><a href="#share-story" className="button">Share your story ↓</a></div>
          </div>
          <figure className="frame campaign-polaroid">
            <div className="photo"><Photo src="/images/products/reworked-jacket.webp" alt="Faded denim jacket with embroidered floral details" eager /></div>
            <figcaption className="eyebrow">Illustrative archive / The family jacket</figcaption>
          </figure>
        </div>
      </section>
      <div className="wrap page-shell studio-page">
        <section className="studio-copy">
          <p className="eyebrow accent">How it works</p>
          <h2>Give a garment a second story.</h2>
          <ol className="campaign-steps">
            {steps.map((step, index) => <li key={step}><span className="eyebrow accent">Step 0{index + 1}</span><p>{step}</p></li>)}
          </ol>
        </section>
        <section className="studio-copy">
          <p className="eyebrow accent">Illustrative examples</p>
          <h2>What a second story could look like.</h2>
          <div className="studio-grid-list">
            {campaign.map(({ story, title, description, image }) => <StudioCard key={story} href={`/transformations/${story}`} heading="h3" label="Design concept" title={title} description={description} image={image} />)}
          </div>
        </section>
        <section className="studio-split equal" id="share-story">
          <div className="studio-copy">
            <p className="eyebrow accent">Campaign submissions</p>
            <h2>What does your garment mean to you?</h2>
            <p>Prepare your story here, then attach a photograph in Telegram if you choose to share it. You decide whether your name, images or story can be published.</p>
          </div>
          <InquiryForm subject="I would like to share an idea for #MySecondStory." fields={[
            { name: "garment", label: "Garment type", options: ["Jacket", "Jeans", "Shirt", "Bag", "Other"], required: true },
            { name: "story", label: "Your garment’s story", placeholder: "What makes it worth keeping?", required: true },
            { name: "idea", label: "Redesign idea", placeholder: "How would you like to wear or use it again?" },
          ]} />
        </section>
      </div>
    </>
  );
}
