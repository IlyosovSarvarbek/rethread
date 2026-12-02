import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InquiryForm from "@/components/inquiry/inquiry-form";
import { Action, PageIntro, Photo } from "@/components/ui/editorial";
import { findBySlug, workshops } from "@/lib/catalogue";
import { priceLabel } from "@/lib/price";
import "@/components/studio/studio.css";
import "@/components/inquiry/inquiry.css";

type Props = PageProps<"/workshops/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return workshops.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const workshop = findBySlug(workshops, (await params).slug);
  return workshop ? { title: workshop.name, description: workshop.description } : {};
}

export default async function WorkshopDetail({ params }: Props) {
  const workshop = findBySlug(workshops, (await params).slug);
  if (!workshop) notFound();

  return (
    <div className="wrap page-shell studio-page">
      <nav aria-label="Breadcrumb" className="studio-breadcrumbs eyebrow"><Link href="/workshops">Workshops</Link><span aria-hidden="true">/</span><span aria-current="page">{workshop.name}</span></nav>
      <PageIntro label={`Beginner · ${workshop.duration} · ${priceLabel(workshop.price)} illustrative`} title={workshop.name}>{workshop.description}</PageIntro>
      <div className="studio-split">
        <div className="studio-copy">
          <figure className="frame">
            <div className="photo"><Photo src={workshop.image} alt="" eager /></div>
            <figcaption className="eyebrow">DIY workshop / Studio illustration</figcaption>
          </figure>
          <section className="info-slab"><h2>What you’ll learn</h2><ul>{workshop.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></section>
        </div>
        <section className="studio-copy">
          <h2>What to bring</h2>
          <p>{workshop.bring}</p>
          <p>Dates and a studio location are still being planned. You can prepare an inquiry about joining a future session.</p>
          <InquiryForm subject={`I am interested in the workshop “${workshop.name}”.`} fields={[
            { name: "notes", label: "Participation questions", placeholder: "Ask about a session, materials or accessibility." },
          ]} />
          <div className="actions"><Action href="/workshops" secondary>See other workshops</Action></div>
        </section>
      </div>
    </div>
  );
}
