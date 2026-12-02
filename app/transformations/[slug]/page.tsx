import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Compare from "@/components/studio/compare";
import { Action, PageIntro, Photo } from "@/components/ui/editorial";
import { findBySlug, transformations } from "@/lib/catalogue";
import "@/components/studio/studio.css";

type Props = PageProps<"/transformations/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return transformations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = findBySlug(transformations, (await params).slug);
  return story ? { title: story.name, description: story.description } : {};
}

export default async function TransformationStory({ params }: Props) {
  const story = findBySlug(transformations, (await params).slug);
  if (!story) notFound();

  return (
    <div className="wrap page-shell studio-page">
      <nav aria-label="Breadcrumb" className="studio-breadcrumbs eyebrow"><Link href="/transformations">Transformations</Link><span aria-hidden="true">/</span><span aria-current="page">{story.name}</span></nav>
      <PageIntro label="Illustrative garment study" title={story.name}>{story.description}</PageIntro>
      <div className="studio-stages">
        {story.stages.map(({ src, alt, label, caption }, index) => (
          <figure key={label} className="frame">
            <div className="photo"><Photo src={src} alt={alt} sizes="(max-width: 650px) 92vw, 35vw" /></div>
            <figcaption><p className="eyebrow accent">Stage 0{index + 1}</p><h2>{label}</h2><p>{caption}</p></figcaption>
          </figure>
        ))}
      </div>
      <section className="info-slab">
        <h2>The material, reimagined.</h2>
        <p className="lede">{story.story}</p>
        <Compare before={story.stages[0]} after={story.stages[story.stages.length - 1]} />
        <p>These separate images illustrate a possible transformation.</p>
        <div className="actions"><Action href="/transform">Transform your clothes</Action><Action href="/transformations" secondary>More transformations</Action></div>
      </section>
    </div>
  );
}
