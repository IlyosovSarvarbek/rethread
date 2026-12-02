import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InquiryForm from "@/components/inquiry/inquiry-form";
import { Action, PageIntro, Photo } from "@/components/ui/editorial";
import { findBySlug, services } from "@/lib/catalogue";
import "@/components/studio/studio.css";
import "@/components/inquiry/inquiry.css";

type Props = PageProps<"/services/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findBySlug(services, (await params).slug);
  return service ? { title: service.name, description: service.description } : {};
}

export default async function ServiceDetail({ params }: Props) {
  const service = findBySlug(services, (await params).slug);
  if (!service) notFound();

  return (
    <div className="wrap page-shell studio-page">
      <nav aria-label="Breadcrumb" className="studio-breadcrumbs eyebrow"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></nav>
      <PageIntro label="Studio services" title={service.name}>{service.description}</PageIntro>
      <div className="studio-split">
        <figure className="frame">
          <div className="photo"><Photo src={service.image} alt="" eager /></div>
          <figcaption className="eyebrow">RE:THREAD / Studio illustration</figcaption>
        </figure>
        <section className="studio-copy">
          <h2>Make it personal.</h2>
          <p className="lede">{service.details}</p>
          <InquiryForm subject={`I would like to ask about your service: ${service.name}.`} fields={[
            { name: "idea", label: "What are you looking for?", placeholder: "Tell us about the garment or project you have in mind." },
          ]} />
          <div className="actions">
            {service.slug === "diy-workshops" ? <Action href="/workshops" secondary>See all workshops</Action>
              : service.slug === "handmade-totes" ? <Action href="/shop?category=tote-bags" secondary>Shop tote bags</Action>
              : <Action href="/transform" secondary>Plan a transformation</Action>}
          </div>
        </section>
      </div>
    </div>
  );
}
