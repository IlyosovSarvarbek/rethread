"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import ProductCard from "./product-card";
import type { Product } from "@/lib/catalogue";

type Category = { slug: string; name: string };
type Sort = "featured" | "ascending" | "descending";

export default function CatalogueBrowser({ products, categories }: {
  products: readonly Product[];
  categories: readonly Category[];
}) {
  const slug = useSearchParams().get("category");
  const initialCategory = categories.find((item) => item.slug === slug)?.name ?? "";
  return <CatalogueFilters key={initialCategory} initialCategory={initialCategory} products={products} categories={categories} />;
}

function CatalogueFilters({ products, categories, initialCategory }: {
  products: readonly Product[];
  categories: readonly Category[];
  initialCategory: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [available, setAvailable] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const term = search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const searchable = `${product.name} ${product.id} ${product.category} ${product.description}`.toLowerCase();
    return (!category || product.category === category) && (!available || product.available) && searchable.includes(term);
  }).sort((a, b) => {
    if (sort === "ascending") return a.price - b.price;
    if (sort === "descending") return b.price - a.price;
    return Number(b.featured) - Number(a.featured);
  });

  function reset() {
    setCategory("");
    setSearch("");
    setSort("featured");
    setAvailable(false);
  }

  return (
    <>
      <section aria-label="Product filters" className="catalogue-filters">
        <div className="category-buttons" aria-label="Categories" role="group">
          <button type="button" className="chip" aria-pressed={!category} onClick={() => setCategory("")}>All products</button>
          {categories.map(({ name, slug }) => (
            <button type="button" className="chip" key={slug} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
        <div className="catalogue-controls" data-filters-open={filtersOpen}>
          <label className="shop-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search products</span>
            <input type="search" placeholder="Search pieces…" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <button type="button" className="chip mobile-filter-toggle" aria-expanded={filtersOpen} aria-controls="catalogue-options" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={15} aria-hidden="true" /> Filters</button>
          <div id="catalogue-options" className="catalogue-options">
          <label className="shop-sort"><span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
              <option value="featured">Sort: Featured</option>
              <option value="ascending">Price: Low to high</option>
              <option value="descending">Price: High to low</option>
            </select>
          </label>
          <label className="shop-available"><input type="checkbox" checked={available} onChange={(event) => setAvailable(event.target.checked)} /> Available only</label>
          </div>
        </div>
      </section>
      <div className="catalogue-status">
        <p className="eyebrow" role="status">Showing {filtered.length} of {products.length} products</p>
        <button className="text-link" type="button" onClick={reset}>Clear filters</button>
      </div>
      {filtered.length ? (
        <section aria-label="Products" className="product-grid">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </section>
      ) : (
        <section className="catalogue-empty">
          <p className="eyebrow accent">No matching pieces</p>
          <h2>Nothing matches your current filters.</h2>
          <p>Try another search or <Link className="text-link" href="/transform">bring your own garment</Link> to create something custom.</p>
          <button className="button" type="button" onClick={reset}>Reset all filters</button>
        </section>
      )}
    </>
  );
}
