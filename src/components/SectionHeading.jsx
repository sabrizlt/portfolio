import React from "react";
import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({ index, label, title }) {
  return (
    <ScrollReveal className="mb-12 md:mb-20">
      <div className="flex items-center gap-4 border-t border-line pt-5">
        <span className="label text-signal!">{index}</span>
        <span className="label">{label}</span>
      </div>
      <h2 className="mt-8 max-w-4xl text-4xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.05]">{title}</h2>
    </ScrollReveal>
  );
}
