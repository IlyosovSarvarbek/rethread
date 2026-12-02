import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Action({ href, children, secondary = false }: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  const className = `button${secondary ? " button-outline" : ""}`;
  const content = <>{children}<ArrowUpRight size={17} aria-hidden="true" /></>;

  return href.startsWith("/")
    ? <Link className={className} href={href}>{content}</Link>
    : <a className={className} href={href} target="_blank" rel="noopener noreferrer">{content}</a>;
}

export function PageIntro({ label, title, children }: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="page-intro">
      <p className="eyebrow accent">{label}</p>
      <h1 className="display">{title}</h1>
      <p className="lede">{children}</p>
    </header>
  );
}

export function Photo({ src, alt, sizes = "(max-width: 720px) 100vw, 50vw", eager = false }: {
  src: string;
  alt: string;
  sizes?: string;
  eager?: boolean;
}) {
  return <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />;
}

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="accordion">
      <summary>{title}<Plus size={17} aria-hidden="true" /></summary>
      <div className="accordion-copy">{children}</div>
    </details>
  );
}
