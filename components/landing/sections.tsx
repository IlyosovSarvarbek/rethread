import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Scissors, Send, Store } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { Action, Photo } from "@/components/ui/editorial";
import ProductCard from "@/components/shop/product-card";
import { campaign, featuredProducts, services, transformations, workshops } from "@/lib/catalogue";
import { site } from "@/lib/site";

function EditorialWords({ text }: { text: string }) {
  return (
    <span data-word-reveal>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className="editorial-word"><span>{word}</span></span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <>
      <div className="opening forest">
        <div className="wrap opening-inner">
          <div><span className="eyebrow on-dark">Scene 01</span><span className="opening-stitch" aria-hidden="true" /><span className="serif">A new story begins.</span></div>
          <span className="eyebrow opening-tag">RE:THREAD STUDIO · GIVE OLD THINGS A NEW STORY</span>
        </div>
      </div>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-title" data-hero-text>
            <p className="eyebrow hero-label" data-hero-item>Collection 001 — Second Life</p>
            <h1 id="hero-title" className="display">
              <span className="hero-mask"><span data-hero-line>OLD THREADS.</span></span>
              <span className="hero-mask">{" "}<em className="serif accent" data-hero-line>New stories.</em></span>
            </h1>
          </div>
          <div className="hero-copy" data-hero-text>
            <p className="lede" data-hero-item>Transform the clothes you already own into something fashionable, personal and entirely new.</p>
            <div className="actions" data-hero-item>
              <Action href="/shop">Explore the collection</Action>
              <Action href="/transform" secondary>Transform your clothes</Action>
            </div>
            <a href="#forgotten" className="hero-scroll eyebrow" data-hero-item><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
          </div>
          <div className="hero-photos">
            <figure className="frame hero-main" data-hero-frame>
              <div className="photo"><Photo src="/images/editorial/patchwork-look.webp" alt="An editorial model in a colorful reclaimed denim jacket" sizes="(max-width: 720px) 92vw, 37vw" eager /></div>
              <figcaption className="eyebrow"><span>Look 01 / Patchwork</span><span>RT-002</span></figcaption>
            </figure>
            <figure className="frame hero-aside" data-hero-frame>
              <div className="photo"><Photo src="/images/products/color-story-tote.webp" alt="Colorful patchwork tote with black handles" sizes="(max-width: 720px) 27vw, 15vw" /></div>
              <figcaption className="eyebrow">Look 02 / Tote</figcaption>
            </figure>
            <svg className="hero-thread" viewBox="0 0 212 112" fill="none" aria-hidden="true"><path d="M2 89C51 133 91 58 129 41c27-12 62 12 49 31-16 24-53-3-39-27 12-19 35-27 70-43" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 5" /></svg>
          </div>
        </div>
      </section>
    </>
  );
}

export function Forgotten() {
  return (
    <section id="forgotten" className="dark band">
      <div className="wrap editorial-pair">
        <figure className="frame archive-frame">
          <div className="photo" data-parallax><Photo src="/images/stories/colorful-shirts.webp" alt="A pile of forgotten cotton shirts in warm colors" /></div>
          <figcaption className="eyebrow">Archive / Unworn garments</figcaption>
        </figure>
        <div className="editorial-copy">
          <p className="eyebrow on-dark">The forgotten wardrobe</p>
          <h2 className="headline" data-reveal><EditorialWords text="WHAT ABOUT THE CLOTHES YOU NO LONGER WEAR?" /></h2>
          <p className="serif editorial-quote">Keep them. Throw them away. Or give them a new story.</p>
          <p className="lede">Your wardrobe might already contain the materials for your next favourite piece.</p>
          <a href="#transformation" className="text-link">See the possibility <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

export function Transformation() {
  const story = transformations[0];
  return (
    <section className="band transformation" id="transformation" data-transformation>
      <div className="wrap transform-inner">
        <div className="section-top">
          <div>
            <p className="eyebrow accent">01 / The art of transformation</p>
            <h2 className="headline" data-reveal><EditorialWords text="SAME MATERIAL." /><br /><em className="serif accent">A different story.</em></h2>
          </div>
          <div className="transform-links">
            {transformations.map(({ slug, name }) => <Link key={slug} href={`/transformations/${slug}`}>{name} <ArrowUpRight size={13} aria-hidden="true" /></Link>)}
          </div>
        </div>
        <div className="stage-grid" role="region" aria-label="Transformation stages" tabIndex={0}>
          {story.stages.map(({ label, caption, src, alt }, index) => (
            <figure key={label} className="stage" data-stage>
              <figcaption>
                <p className="eyebrow">Stage 0{index + 1} — {["Before", "Process", "After"][index]}</p>
                <h3>{label}</h3>
              </figcaption>
              <div className="photo" data-stage-photo><Photo src={src} alt={alt} sizes="(max-width: 720px) 85vw, 33vw" /></div>
              <p>{caption}</p>
            </figure>
          ))}
        </div>
        <div className="story-progress" aria-hidden="true"><span data-transform-progress /></div>
        <div className="section-bottom">
          <p className="eyebrow">Illustrative transformation · separate material studies</p>
          <Action href="/transformations" secondary>Explore more transformations</Action>
        </div>
      </div>
    </section>
  );
}

export function Offerings() {
  return (
    <section className="band paper" aria-labelledby="offerings-title">
      <div className="wrap">
        <div className="section-top">
          <div><p className="eyebrow accent">02 / What we do</p><h2 className="headline" id="offerings-title" data-reveal>FIVE WAYS TO <em className="serif accent">REIMAGINE</em> FASHION.</h2></div>
          <Action href="/services" secondary>Explore our services</Action>
        </div>
        <div className="offer-grid">
          {services.map((service, index) => (
            <article key={service.slug} className="offer-card" data-offer>
              <span className="offer-number eyebrow">0{index + 1}</span>
              {index < 2 && <div className="photo" data-parallax><Photo src={service.image} alt="" sizes="(max-width: 720px) 100vw, 50vw" /></div>}
              <div>
                <h3><Link href={`/services/${service.slug}`}>{service.name} <ArrowUpRight size={21} aria-hidden="true" /></Link></h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Collection() {
  return (
    <section className="band collection" id="collection" data-collection>
      <div className="wrap">
        <div className="section-top">
          <div><p className="eyebrow accent">03 / The Second Life Collection</p><h2 className="headline" data-reveal><EditorialWords text="GOOD THINGS DESERVE A" />{" "}<em className="serif accent">SECOND LIFE.</em></h2></div>
          <p className="eyebrow">Illustrative collection · {String(featuredProducts.length).padStart(2, "0")} featured pieces</p>
        </div>
        <div className="collection-viewport" data-collection-viewport>
          <div className="collection-track" data-collection-track>
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} sizes="(max-width: 720px) 61vw, 33vw" />)}
            <article className="collection-end forest">
              <p className="eyebrow on-dark">The full collection</p>
              <h3>FIND YOUR NEXT <em className="serif">FAVOURITE.</em></h3>
              <Action href="/shop">Shop the collection</Action>
            </article>
          </div>
        </div>
        <div className="story-progress" aria-hidden="true"><span data-collection-progress /></div>
        <Link className="text-link collection-link" href="/shop">Shop the collection <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function Personalization() {
  return (
    <section className="paper band">
      <div className="wrap editorial-pair">
        <div className="personal-photos">
          <div className="photo" data-parallax><Photo src="/images/products/reborn-denim-jacket.webp" alt="Patchwork denim jacket with contrasting shoulders" /></div>
          <div className="photo" data-parallax><Photo src="/images/stories/patchwork-detail.webp" alt="Close-up of visible patchwork stitches" sizes="(max-width: 720px) 36vw, 20vw" /></div>
        </div>
        <div className="editorial-copy">
          <p className="eyebrow accent">Make it yours</p>
          <h2 className="headline" data-reveal>YOUR CLOTHES. YOUR IDEAS.<br /><em className="serif accent">Your story.</em></h2>
          <p className="lede">Choose the colors, details and creative direction. We help bring your ideas to life.</p>
          <div className="swatches" aria-label="Available directions">
            {["Embroidered initials", "Floral designs", "Colorful patches", "Geometric patterns", "Meaningful symbols"].map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="actions"><Action href="/transform">Start your transformation</Action></div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Bring it.", "Choose a garment you no longer wear."],
  ["Imagine it.", "Tell us what you would like to change."],
  ["Recreate it.", "We redesign, repair or personalize your garment."],
  ["Enjoy it again.", "Wear something with personal meaning."],
];

export function Process() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="section-top"><h2 className="headline" data-reveal>A NEW STORY IN FOUR SIMPLE STEPS.</h2><Action href="/transform" secondary>Give your clothes a second life</Action></div>
        <ol className="steps">
          {steps.map(([title, copy], index) => <li key={title}><span className="eyebrow accent">Step 0{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}
        </ol>
        <div className="studio-grid">
          <article><Store size={23} aria-hidden="true" /><div><h3>Bring it to the studio</h3><p>Our proposed studio would make it possible to choose fabrics together.</p></div></article>
          <article><Send size={23} aria-hidden="true" /><div><h3>Discuss your ideas online</h3><p>Prepare an inquiry, then share garment photos directly through Telegram.</p></div></article>
        </div>
      </div>
    </section>
  );
}

export function WorkshopPreview() {
  return (
    <>
      <section className="band paper">
        <div className="wrap editorial-pair">
          <div className="photo accessible-photo" data-parallax><Photo src="/images/editorial/studio-style.webp" alt="Two adults styling upcycled denim and embroidered clothing" /></div>
          <div className="editorial-copy">
            <p className="eyebrow accent">Style within reach</p>
            <h2 className="headline" data-reveal>CREATIVITY IS FOR EVERYONE.</h2>
            <p className="lede">Build a personal style from the clothes you already have. Repair a favourite piece, bring fabric to a workshop or find a one-of-a-kind addition.</p>
            <p>Student offers and discounts for bringing your own fabric are planned.</p>
            <div className="actions"><Action href="/contact" secondary>Ask about studio offers</Action></div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap editorial-pair workshop-pair">
          <div className="editorial-copy">
            <p className="eyebrow accent">04 / Create together</p>
            <h2 className="headline" data-reveal>DON’T JUST WEAR IT.<br /><em className="serif accent">Create it.</em></h2>
            <div className="workshop-links">
              {workshops.map((workshop, index) => <Link href={`/workshops/${workshop.slug}`} key={workshop.slug}><span className="eyebrow">0{index + 1}</span>{workshop.name}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}
            </div>
            <div className="actions"><Action href="/workshops">Explore DIY workshops</Action></div>
          </div>
          <figure className="frame">
            <div className="photo workshop-image" data-parallax><Photo src="/images/stories/workshop.webp" alt="Workshop participants working together at a textile table" /></div>
            <figcaption className="eyebrow">The workshop / Studio concept <Scissors size={15} aria-hidden="true" /></figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}

export function CampaignPreview() {
  return (
    <section className="forest band campaign-preview" data-campaign>
      <div className="wrap">
        <div className="section-top">
          <div>
            <p className="serif campaign-hash" data-campaign-hash>#<span>MySecondStory</span></p>
            <h2 className="headline" data-reveal>SOME CLOTHES MEAN MORE THAN OTHERS.</h2>
          </div>
          <p className="lede">An old jacket. A favourite shirt. A pair of jeans from an unforgettable moment. Some things are worth keeping in a different form.</p>
        </div>
        <div className="campaign-collage">
          {campaign.map((example) => <Link className="frame" data-campaign-card href={`/transformations/${example.story}`} key={example.story}>
            <div className="photo"><Photo src={example.image} alt={example.title + ", an illustrative garment concept"} sizes="(max-width: 720px) 90vw, 32vw" /></div>
            <span>{example.title}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>)}
        </div>
        <div className="section-bottom"><p className="eyebrow on-dark">Share a story · Imagine a redesign · Publish with permission</p><Action href="/my-second-story">Share your story</Action></div>
      </div>
    </section>
  );
}

export function Community() {
  return (
    <section className="band">
      <div className="wrap community-grid">
        <div className="editorial-copy">
          <p className="eyebrow accent">Community</p>
          <h2 className="headline" data-reveal>A CREATIVE COMMUNITY.</h2>
          <p className="lede">We plan to share craftsmanship, second lives and projects with schools, universities and local artists.</p>
          <div className="actions">
            {site.instagram && <Action href={site.instagram} secondary><Camera size={17} aria-hidden="true" /> Instagram</Action>}
            {site.tiktok && <Action href={site.tiktok} secondary>TikTok</Action>}
            {!site.instagram && !site.tiktok && <Link href="/contact" className="text-link">Get in touch <ArrowRight size={17} aria-hidden="true" /></Link>}
          </div>
        </div>
        <div className="editorial-copy philosophy">
          <p className="eyebrow accent">Our philosophy & future</p>
          <h2 className="headline" data-reveal>THE FUTURE ISN’T ALWAYS NEW.</h2>
          <p className="serif editorial-quote">Small creative choices can give materials a longer, more meaningful life.</p>
          <div className="actions"><Action href="/about">Discover our story</Action></div>
        </div>
      </div>
    </section>
  );
}
