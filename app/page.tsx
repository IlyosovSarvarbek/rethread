import { Action } from "@/components/ui/editorial";

export default function Home() {
  return (
    <section className="wrap band">
      <p className="eyebrow accent">RE:THREAD studio</p>
      <h1 className="display">Old threads.<br /><em className="serif accent">New stories.</em></h1>
      <p className="lede my-6">Give old things a new story.</p>
      <Action href="/shop">Explore the collection</Action>
    </section>
  );
}
