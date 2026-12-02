import type { Metadata } from "next";
import { Action, PageIntro, Photo } from "@/components/ui/editorial";
import { site } from "@/lib/site";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Our story" };

export default function About() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Our story" title="THE FUTURE ISN’T ALWAYS NEW.">{site.slogan}</PageIntro>
      <div className="studio-split equal">
        <figure className="frame">
          <div className="photo"><Photo src="/images/editorial/studio-style.webp" alt="Two people wearing reclaimed denim and embroidered cotton" eager /></div>
          <figcaption className="eyebrow">RE:THREAD / Studio concept</figcaption>
        </figure>
        <section className="studio-copy">
          <h2>Style with a past.</h2>
          <p className="lede">RE:THREAD started as a student business concept with a simple idea. A piece of clothing can still be useful and meaningful after you stop wearing it.</p>
          <p>We imagine a studio where you can bring in a garment, choose colors and details, or learn how to change it yourself. Finished pieces, repairs and beginner workshops make room for more ways to develop a personal style on a budget.</p>
          <div className="actions"><Action href="/services">Explore what we do</Action></div>
        </section>
      </div>
      <section className="info-slab">
        <h2>Start local. Grow with the community.</h2>
        <p className="lede">The proposed studio would begin locally. Plans include student offers, workshops with schools and universities, and creative projects with local artists. A wider online collection could follow once the local studio is established.</p>
        <div className="actions"><Action href="/contact" secondary>Get in touch</Action><Action href="/my-second-story">Explore #MySecondStory</Action></div>
      </section>
    </div>
  );
}
