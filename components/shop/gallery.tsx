"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Photo } from "@/components/ui/editorial";
import type { ProductImage } from "@/lib/catalogue";

export default function Gallery({ images }: { images: ProductImage[] }) {
  const [selected, select] = useState(0);
  const slides = images.length > 1 ? images : [...images, { ...images[0], caption: "Detail view", alt: images[0].alt.replace("front view", "detail crop") }];
  const image = slides[selected];
  const isCrop = images.length === 1 && selected === 1;

  return (
    <div className="gallery">
      <figure className="frame gallery-main">
        <div className={`photo${isCrop ? " gallery-crop" : ""}`}>
          <Photo src={image.src} alt={image.alt} eager={selected === 0} sizes="(max-width: 850px) 95vw, 52vw" />
          <div className="gallery-arrows">
            <button aria-label="Previous image" type="button" onClick={() => select((selected + slides.length - 1) % slides.length)}><ArrowLeft size={19} aria-hidden="true" /></button>
            <button aria-label="Next image" type="button" onClick={() => select((selected + 1) % slides.length)}><ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
        <figcaption className="eyebrow" aria-live="polite"><span>{String(selected + 1).padStart(2, "0")} / {image.caption}</span><span>{selected + 1} of {slides.length}</span></figcaption>
      </figure>
      <div className="gallery-thumbs" aria-label="Choose product image" role="group">
        {slides.map(({ src, caption }, index) => (
          <button type="button" className="frame" key={caption} aria-pressed={selected === index} onClick={() => select(index)}>
            <div className={`photo${images.length === 1 && index === 1 ? " gallery-crop" : ""}`}><Photo src={src} alt="" sizes="(max-width: 720px) 24vw, 13vw" /></div>
            <span className="eyebrow">{caption}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
