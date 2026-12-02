import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogueBrowser from "@/components/shop/catalogue-browser";
import ProductCard from "@/components/shop/product-card";
import { PageIntro } from "@/components/ui/editorial";
import { categories, products } from "@/lib/catalogue";
import "@/components/shop/cards.css";
import "@/components/shop/storefront.css";

export const metadata: Metadata = { title: "Shop the Second Life collection" };

export default function Shop() {
  return (
    <div className="wrap page-shell catalogue-page">
      <PageIntro label="Catalogue · Illustrative pieces" title="THE COLLECTION">
        Unique pieces, reclaimed materials and entirely new possibilities.
      </PageIntro>
      <Suspense fallback={<section aria-label="Products" className="product-grid mt-7">{products.map((product) => <ProductCard key={product.id} product={product} />)}</section>}>
        <CatalogueBrowser products={products} categories={categories} />
      </Suspense>
    </div>
  );
}
