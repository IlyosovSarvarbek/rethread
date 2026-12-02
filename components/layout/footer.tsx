import Link from "next/link";
import { Action } from "@/components/ui/editorial";
import { navigation, site } from "@/lib/site";

const footerLinks = [...navigation, { href: "/transformations", label: "Transformations" },
  { href: "/contact", label: "Contact" }, { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" }, { href: "/terms", label: "Terms" }];

export default function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="footer-lead">
          <div>
            <p className="eyebrow on-dark">The next chapter is yours</p>
            <h2 className="headline">GIVE OLD THINGS<br /> <em className="serif">A NEW STORY.</em></h2>
          </div>
          <div className="actions">
            <Action href="/shop">Explore the collection</Action>
            <Action href="/transform" secondary>Transform your clothes</Action>
          </div>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {footerLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="footer-wordmark" data-footer-wordmark aria-hidden="true">RE<span>:</span>THREAD</div>
        <p className="footer-notice">{site.notice}</p>
      </div>
    </footer>
  );
}
