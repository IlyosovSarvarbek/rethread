import type { Metadata } from "next";
import { StudioCard } from "@/components/studio/editorial-grid";
import { PageIntro } from "@/components/ui/editorial";
import { services } from "@/lib/catalogue";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Studio services" };

export default function Services() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="What we do" title="FIVE WAYS TO REIMAGINE FASHION.">
        Make something personal, give a favourite garment more time or learn how to make the next piece yourself.
      </PageIntro>
      <div className="studio-grid-list">
        {services.map(({ slug, name, description, image }, index) => (
          <StudioCard key={slug} href={`/services/${slug}`} title={name} description={description} image={image} label={`0${index + 1} / Studio service`} />
        ))}
      </div>
    </div>
  );
}
