import { Action } from "@/components/ui/editorial";

export default function NotFound() {
  return (
    <section className="wrap band">
      <p className="eyebrow accent">404 · A loose thread</p>
      <h1 className="display mt-4">This page has moved on.</h1>
      <p className="lede my-7">Pick up the story at the studio or explore the collection.</p>
      <div className="actions"><Action href="/">Back to the studio</Action><Action href="/shop" secondary>Shop the collection</Action></div>
    </section>
  );
}
