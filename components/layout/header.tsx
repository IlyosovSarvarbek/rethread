"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { navigation } from "@/lib/site";

export function Wordmark() {
  return <>RE<span>:</span>THREAD</>;
}

export default function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);

  const links = navigation.map(({ href, label }) => (
    <Link key={href} href={href} className={href === "/my-second-story" ? "nav-campaign" : ""}
      aria-current={pathname === href ? "page" : undefined} onClick={() => menu.current?.close()}>
      {label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="wordmark" aria-label="RE:THREAD home"><Wordmark /></Link>
        <nav aria-label="Primary" className="desktop-nav">{links}</nav>
        <Link href="/transform" className="button header-cta">Start a transformation <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <button type="button" className="menu-toggle" aria-label="Open menu" aria-haspopup="dialog" aria-controls="mobile-menu" onClick={() => menu.current?.showModal()}>
          <Menu size={25} aria-hidden="true" />
        </button>
      </div>
      <dialog className="mobile-menu" ref={menu} id="mobile-menu" aria-label="Site menu" key={pathname}>
        <div className="menu-heading">
          <Link href="/" className="wordmark" aria-label="RE:THREAD home" onClick={() => menu.current?.close()}><Wordmark /></Link>
          <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()}><X size={25} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Mobile primary">{links}<Link href="/contact" onClick={() => menu.current?.close()}>Contact</Link></nav>
        <p className="serif">Give old things a new story.</p>
      </dialog>
    </header>
  );
}
