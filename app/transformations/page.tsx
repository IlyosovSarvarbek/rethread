import type { Metadata } from "next";
import { StudioCard } from "@/components/studio/editorial-grid";
import { Action, PageIntro } from "@/components/ui/editorial";
import { transformations } from "@/lib/catalogue";
import "@/components/studio/studio.css";

export const metadata: Metadata = { title: "Transformations" };

export default function Transformations() {
  return (
    <div className="wrap page-shell studio-page">
      <PageIntro label="The art of transformation" title="SAME MATERIAL. A DIFFERENT STORY.">
        See what worn denim, unworn shirts and familiar silhouettes could become. Each story is an illustrative design study.
      </PageIntro>
      <div className="studio-grid-list">
        {transformations.map(({ slug, name, description, stages }) => (
          <StudioCard key={slug} href={`/transformations/${slug}`} title={name} description={description} image={stages[stages.length - 1].src} beforeImage={stages[0]} label="Before & after" />
        ))}
      </div>
      <div className="actions"><Action href="/transform">Start a transformation</Action></div>
    </div>
  );
}
