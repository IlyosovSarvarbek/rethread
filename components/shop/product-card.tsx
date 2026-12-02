import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/editorial";
import type { Product } from "@/lib/catalogue";
import { priceLabel } from "@/lib/price";

export default function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  const image = product.images[0];
  return (
    <article className="product-card">
      <Link href={`/shop/${product.slug}`}>
        <div className="photo product-photo">
          <Photo src={image.src} alt={image.alt} sizes={sizes ?? "(max-width: 760px) 47vw, (max-width: 1100px) 31vw, 23vw"} />
          <span className="product-badge">{product.available ? product.badge : "Archive · unavailable"}</span>
        </div>
        <div className="product-card-copy">
          <div className="card-meta eyebrow"><span>{product.id}</span><span>{priceLabel(product.price, product.currency)}</span></div>
          <h3>{product.name} <ArrowUpRight size={16} aria-hidden="true" /></h3>
          <p>{product.category}</p>
        </div>
      </Link>
    </article>
  );
}
