import Link from "next/link";
import { Action } from "@/components/ui/editorial";
import { navigation, site } from "@/lib/site";
import { inquiryMessage, telegramUrl } from "@/lib/telegram";

const footerLinks = [...navigation, { href: "/transformations", label: "Transformations" },
  { href: "/contact", label: "Contact" }, { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" }, { href: "/terms", label: "Terms" }];

export default function Footer() {
  const telegram = telegramUrl(inquiryMessage("I have a question for the studio.", []));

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
        {(telegram || site.instagram || site.tiktok) && <nav className="footer-socials" aria-label="Studio channels">
          {telegram && <a className="text-link" href={telegram} target="_blank" rel="noopener noreferrer">Telegram ↗</a>}
          {site.instagram && <a className="text-link" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}
          {site.tiktok && <a className="text-link" href={site.tiktok} target="_blank" rel="noopener noreferrer">TikTok ↗</a>}
        </nav>}
        <div className="footer-wordmark" data-footer-wordmark aria-hidden="true">RE<span>:</span>THREAD</div>
        <p className="footer-notice">{site.notice}</p>
      </div>
    </footer>
  );
}
