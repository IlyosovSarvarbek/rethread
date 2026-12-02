import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function animateTransform(section: HTMLElement, headerHeight: number) {
  const panels = [...section.querySelectorAll<HTMLElement>("[data-stage]")];
  const progress = section.querySelector("[data-transform-progress]");
  const story = gsap.timeline({
    scrollTrigger: {
      trigger: section, start: () => `top top+=${headerHeight}`,
      end: () => `+=${Math.round(innerHeight * .95)}`, pin: true, scrub: true,
    },
  });

  panels.forEach((panel, index) => {
    const image = panel.querySelector("img");
    const photo = panel.querySelector("[data-stage-photo]");
    story.fromTo(photo, { clipPath: "inset(0 14% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none" }, index * .45)
      .fromTo(image, { scale: 1.16, xPercent: -3 }, { scale: 1.02, xPercent: 0, ease: "none" }, index * .45)
      .from(panel.querySelector("figcaption"), { y: 8, opacity: .67 }, index * .45);
  });
  story.to(progress, { scaleX: 1, duration: story.duration(), ease: "none" }, 0);
}

export function animateCollection(section: HTMLElement, headerHeight: number) {
  const viewport = section.querySelector<HTMLElement>("[data-collection-viewport]");
  const track = section.querySelector<HTMLElement>("[data-collection-track]");
  const indicator = section.querySelector("[data-collection-progress]");
  if (!viewport || !track) return;

  const distance = () => Math.max(track.scrollWidth - viewport.clientWidth, 0);
  const conveyor = gsap.timeline({
    scrollTrigger: {
      trigger: section, start: () => `top top+=${headerHeight}`,
      end: () => `+=${Math.max(distance(), 1)}`, pin: true, scrub: true, invalidateOnRefresh: true,
    },
  });
  conveyor.to(track, { x: () => -distance(), duration: 1, ease: "none" })
    .to(indicator, { scaleX: 1, duration: 1, ease: "none" }, 0);

  track.querySelectorAll(".product-card").forEach((card) => {
    ScrollTrigger.create({
      trigger: card, containerAnimation: conveyor, start: "left right", end: "right left", scrub: true,
      animation: gsap.timeline().fromTo(card.querySelector("img"), { xPercent: -3, scale: 1.08 }, {
        xPercent: 3, scale: 1.08, ease: "none", duration: 1,
      }).from(card.querySelector(".product-card-copy"), { y: 11, opacity: .7, duration: .35 }, 0),
    });
  });

  const revealFocused = (event: FocusEvent) => {
    const focused = event.target instanceof HTMLElement ? event.target : null;
    const trigger = conveyor.scrollTrigger;
    if (!focused || !trigger || distance() < 1) return;

    const current = focused.getBoundingClientRect();
    const window = viewport.getBoundingClientRect();
    if (current.left >= window.left && current.right <= window.right + 1) return;

    const offset = current.left - window.left - (Number(gsap.getProperty(track, "x")) || 0);
    const progress = gsap.utils.clamp(0, 1, offset / distance());
    trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
    ScrollTrigger.update();
  };

  viewport.addEventListener("focusin", revealFocused);
  return () => viewport.removeEventListener("focusin", revealFocused);
}
