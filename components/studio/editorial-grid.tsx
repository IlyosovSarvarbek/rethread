import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/editorial";

export function StudioCard({ href, title, label, description, image, beforeImage, heading = "h2" }: {
  href: string;
  title: string;
  label: string;
  description: string;
  image: string;
  beforeImage?: { src: string; alt: string };
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <article className="studio-card">
      <Link href={href}>
        {beforeImage ? <div className="studio-card-diptych">
          <div className="photo"><Photo {...beforeImage} sizes="(max-width: 650px) 46vw, 17vw" /><span>Before</span></div>
          <div className="photo"><Photo src={image} alt={title} sizes="(max-width: 650px) 46vw, 17vw" /><span>After</span></div>
        </div> : <div className="photo"><Photo src={image} alt="" sizes="(max-width: 650px) 95vw, (max-width: 950px) 48vw, 32vw" /></div>}
        <div className="studio-card-copy">
          <p className="eyebrow accent">{label}</p>
          <Heading>{title}<ArrowUpRight size={20} aria-hidden="true" /></Heading>
          <p>{description}</p>
        </div>
      </Link>
    </article>
  );
}
