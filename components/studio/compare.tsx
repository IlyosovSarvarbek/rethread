"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/editorial";

export default function Compare({ before, after }: { before: { src: string; alt: string }; after: { src: string; alt: string } }) {
  const [percentage, setPercentage] = useState(50);
  return (
    <div className="compare-view">
      <div className="compare-photo">
        <div className="photo"><Photo {...after} sizes="(max-width: 680px) 94vw, 90vw" /></div>
        <div className="photo" style={{ clipPath: `inset(0 ${percentage}% 0 0)` }}><Photo {...before} sizes="(max-width: 680px) 94vw, 90vw" /></div>
        <span className="compare-divider" style={{ left: `${100 - percentage}%` }} aria-hidden="true" />
      </div>
      <label className="compare-label eyebrow">
        <span>Before</span>
        <input aria-label="Compare before and after" type="range" min={0} max={100} value={percentage} aria-valuetext={`${percentage}% after`}
          onChange={(event) => setPercentage(Number(event.target.value))} />
        <span>After</span>
      </label>
    </div>
  );
}
