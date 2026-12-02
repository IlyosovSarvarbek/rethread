import type { Metadata } from "next";
import { StudioCard } from "@/components/studio/editorial-grid";
import { PageIntro } from "@/components/ui/editorial";
import { workshops } from "@/lib/catalogue";
import { priceLabel } from "@/lib/price";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "DIY workshops" };

export default function Workshops() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="Create together" title="DON’T JUST WEAR IT. CREATE IT.">
        Bring something old and learn to mend, stitch or redesign it in a beginner-friendly workshop. Sessions and prices are illustrative.
      </PageIntro>
      <div className="studio-grid-list">
        {workshops.map(({ slug, name, description, image, price, duration }) => (
          <StudioCard key={slug} href={`/workshops/${slug}`} title={name} description={description} image={image} label={`Beginner · ${duration} · ${priceLabel(price)}`} />
        ))}
      </div>
    </div>
  );
}
