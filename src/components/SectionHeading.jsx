import React from "react";
import ScrollReveal from "./ScrollReveal";
import { Line, RevealWords } from "./Reveal";

export default function SectionHeading({ index, label, title, accent }) {
  return (
    <div className="mb-12 md:mb-20">
      <Line />
      <ScrollReveal className="flex items-center gap-4 pt-5">
        <span className="label text-signal!">{index}</span>
        <span className="label">{label}</span>
      </ScrollReveal>
      <RevealWords
        text={title}
        accent={accent}
        className="mt-8 max-w-4xl text-4xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.05]"
      />
    </div>
  );
}
