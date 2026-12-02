import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/shop/gallery";
import ProductOrder from "@/components/shop/product-order";
import ProductCard from "@/components/shop/product-card";
import { Accordion, Action, Photo } from "@/components/ui/editorial";
import { categories, findBySlug, products } from "@/lib/catalogue";
import { priceLabel } from "@/lib/price";
import "@/components/shop/cards.css";
import "@/components/shop/storefront.css";
import "@/components/shop/detail.css";
import "@/components/inquiry/inquiry.css";

type Props = PageProps<"/shop/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findBySlug(products, (await params).slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = findBySlug(products, (await params).slug);
  if (!product) notFound();

  const category = categories.find(({ name }) => name === product.category);
  const related = products.filter(({ id }) => id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 4);
  const price = priceLabel(product.price, product.currency, 2);

  return (
    <div className="wrap page-shell detail-page">
      <nav className="breadcrumbs eyebrow" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link><span aria-hidden="true">/</span>
        <Link href={category ? `/shop?category=${category.slug}` : "/shop"}>{product.category}</Link>
        <span aria-hidden="true">/</span><span aria-current="page">{product.id}</span>
      </nav>
      <section className="product-detail" aria-labelledby="product-title">
        <Gallery images={product.images} />
        <div className="product-info">
          <div className="product-ident eyebrow"><span className="accent">Collection 001 — Second Life</span><span>{product.id}</span></div>
          <h1 id="product-title">{product.name}</h1>
          <div className="price-row"><p>{price}</p><span className="availability eyebrow">{product.available ? "Available · One of a kind" : "Archive · Unavailable"}</span></div>
          <p>{product.description}</p>
          {product.available ? <ProductOrder name={product.name} id={product.id} price={price} personalization={product.personalization} />
            : <div className="actions"><Action href="/transform">Ask about a similar piece</Action></div>}
          <div>
            <Accordion title="Materials & dimensions">{product.materials}. {product.size}.</Accordion>
            <Accordion title="Care instructions">{product.care}</Accordion>
            <Accordion title="Ordering & delivery">Confirm availability, payment and delivery directly with the studio. Pickup or delivery arrangements are agreed manually.</Accordion>
          </div>
        </div>
      </section>
      <section className="passport">
        <div className="passport-heading">
          <div><p className="eyebrow accent">Garment passport · {product.id}</p><h2 className="headline">WHAT IT USED TO BE.</h2></div>
          <Action href="/transform" secondary>Transform your clothes</Action>
        </div>
        <div className="passport-grid">
          <figure>
            {product.beforeImage && <div className="photo"><Photo src={product.beforeImage} alt={product.previousLife} /></div>}
            <figcaption><p className="eyebrow">Before / The materials</p><h3>{product.previousLife}</h3></figcaption>
          </figure>
          <figure>
            <div className="photo"><Photo src={product.images[0].src} alt={product.images[0].alt} /></div>
            <figcaption><p className="eyebrow">After / {product.id}</p><p>{product.story}</p></figcaption>
          </figure>
        </div>
        <p className="eyebrow">Illustrative garment study</p>
      </section>
      <section className="related-products">
        <h2 className="headline">MORE STORIES TO DISCOVER.</h2>
        <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>
    </div>
  );
}
