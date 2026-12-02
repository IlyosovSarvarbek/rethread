import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/editorial";

export function StudioCard({ href, title, label, description, image }: {
  href: string;
  title: string;
  label: string;
  description: string;
  image: string;
}) {
  return (
    <article className="studio-card">
      <Link href={href}>
        <div className="photo"><Photo src={image} alt="" sizes="(max-width: 650px) 95vw, (max-width: 950px) 48vw, 32vw" /></div>
        <div className="studio-card-copy">
          <p className="eyebrow accent">{label}</p>
          <h2>{title}<ArrowUpRight size={20} aria-hidden="true" /></h2>
          <p>{description}</p>
        </div>
      </Link>
    </article>
  );
}
