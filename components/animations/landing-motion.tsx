"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(root);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = select(".hero")[0];
      const heroEntrance = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroEntrance
        .from(".opening-inner > *", { opacity: 0, y: -8, stagger: .1, duration: .5 })
        .from("[data-hero-line]", { yPercent: 105, stagger: .13, duration: .94 }, .08)
        .from("[data-hero-frame]", { opacity: 0, y: 34, stagger: .15, duration: .85 }, .15)
        .from(".hero-main .photo img", { scale: 1.12, duration: 1.45 }, .15)
        .from("[data-hero-item]", { opacity: 0, y: 14, stagger: .09, duration: .65 }, .32)
        .from(".hero-thread", { clipPath: "inset(0 100% 0 0)", duration: 1.1 }, .35);

      select("[data-reveal]").forEach((heading) => {
        gsap.from(heading, {
          y: 16, opacity: .55, duration: .66, ease: "power2.out",
          scrollTrigger: { trigger: heading, start: "top 91%", once: true },
        });
      });

      const footer = document.querySelector("[data-footer-wordmark]");
      if (footer) {
        gsap.from(footer, {
          clipPath: "inset(100% 0 0 0)", y: 22, duration: .9, ease: "power3.out",
          scrollTrigger: { trigger: footer, start: "top 97%", once: true },
        });
      }

      if (hero) {
        const scroll = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        scroll.to("[data-hero-text]", { y: 34, ease: "none" }, 0)
          .to(".hero-main img", { yPercent: -4, scale: 1.09, ease: "none" }, 0)
          .to(".hero-aside", { y: -32, ease: "none" }, 0);
      }
    }, root.current ?? undefined);

    media.add("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 72;
      const lenis = new Lenis({
        autoRaf: false, anchors: { offset: -headerHeight }, stopInertiaOnNavigate: true,
        allowNestedScroll: true, lerp: .13,
      });
      const tick = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      select("[data-parallax]").forEach((frame) => {
        const image = frame.querySelector("img");
        if (!image) return;
        gsap.fromTo(image, { scale: 1.15, yPercent: -5 }, {
          yPercent: 5, ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }, root.current ?? undefined);

    return () => media.revert();
  }, { scope: root });

  return <div className="landing" ref={root}>{children}</div>;
}
