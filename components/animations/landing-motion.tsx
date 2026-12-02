"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { animateCollection, animateTransform } from "./storytelling";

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

      select("[data-word-reveal]").forEach((heading) => {
        gsap.from(heading.querySelectorAll(".editorial-word > span"), {
          yPercent: 82, opacity: .35, stagger: .035, duration: .58, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 93%", once: true },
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

      const button = select(".hero-copy .button:not(.button-outline)")[0] as HTMLElement | undefined;
      const x = gsap.quickTo(button ?? [], "x", { duration: .38, ease: "power3.out" });
      const y = gsap.quickTo(button ?? [], "y", { duration: .38, ease: "power3.out" });
      const attract = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || !button) return;
        const bounds = button.getBoundingClientRect();
        x((event.clientX - bounds.left - bounds.width / 2) * .12);
        y((event.clientY - bounds.top - bounds.height / 2) * .18);
      };
      const reset = () => { x(0); y(0); };
      button?.addEventListener("pointermove", attract);
      button?.addEventListener("pointerleave", reset);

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
        button?.removeEventListener("pointermove", attract);
        button?.removeEventListener("pointerleave", reset);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }, root.current ?? undefined);

    media.add("(min-width: 1000px) and (min-height: 730px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 72;
      const landing = root.current;
      const transformation = select("[data-transformation]")[0] as HTMLElement | undefined;
      const collection = select("[data-collection]")[0] as HTMLElement | undefined;
      landing?.classList.add("landing-pinned");

      if (transformation) animateTransform(transformation, headerHeight);
      const removeCollectionListener = collection ? animateCollection(collection, headerHeight) : undefined;

      select("[data-offer]").forEach((card, index) => {
        gsap.from(card, {
          y: 24 + (index % 3) * 13, scale: .965, rotation: (index % 2 ? 1 : -1), ease: "none",
          scrollTrigger: { trigger: card, start: "top 98%", end: "top 62%", scrub: true },
        });
      });

      const campaign = select("[data-campaign]")[0];
      gsap.timeline({ scrollTrigger: { trigger: campaign, start: "top 86%", end: "center 56%", scrub: true } })
        .from("[data-campaign-hash]", { clipPath: "inset(0 92% 0 0)", ease: "none", duration: .35 })
        .from("[data-campaign-card]", { y: 36, rotation: (index) => (index - 1) * 6, opacity: .6, stagger: .12, duration: .55 }, .13);

      let mounted = true;
      document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      if (collection) observer.observe(collection);

      return () => {
        mounted = false;
        observer.disconnect();
        removeCollectionListener?.();
        landing?.classList.remove("landing-pinned");
      };
    }, root.current ?? undefined);

    return () => media.revert();
  }, { scope: root });

  return <div className="landing" ref={root}>{children}</div>;
}
