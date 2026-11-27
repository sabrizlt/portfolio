import React from "react";
import Arrow from "./Arrow";
import CVButton from "./CVButton";
import useScrollScene from "./useScrollScene";

const lines = ["Siti e app su misura", "che lavorano", "per la tua attività."];

const facts = [
  { value: "2022", label: "Sviluppo software dal" },
  { value: "6+", label: "Progetti consegnati" },
  { value: "Da remoto", label: "Clienti in Italia e all'estero" },
];

export default function Hero() {
  const ref = useScrollScene((root, gsap) => {
    const scroll = { trigger: root, start: "top top", end: "bottom top", scrub: true };
    gsap.to(root.querySelector("h1"), { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: scroll });
    gsap.to(root.querySelector(".hero-grid"), { yPercent: 25, ease: "none", scrollTrigger: scroll });
  });

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 pt-36 md:pt-48 pb-16 md:pb-24">
        <div className="hero-fade flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="flex items-center gap-3 label text-paper!">
            <span className="pulse" aria-hidden />
            Disponibile per nuovi progetti
          </span>
          <span className="label">Full-Stack Developer · Comiso, Sicilia</span>
        </div>

        <h1 className="mt-10 text-[2.6rem] sm:text-6xl md:text-8xl lg:text-[7.5rem] font-semibold tracking-[-0.02em] leading-[1.02]">
          {lines.map((line, i) => (
            <span key={line} className="rise">
              <span style={{ animationDelay: `${120 + i * 110}ms` }}>
                {i === lines.length - 1 ? (
                  <>
                    {line.slice(0, -1)}
                    <span className="text-signal">.</span>
                  </>
                ) : (
                  line
                )}
              </span>
            </span>
          ))}
        </h1>

        <div className="hero-fade mt-12 md:mt-16 grid gap-10 md:grid-cols-12 md:items-end" style={{ animationDelay: "550ms" }}>
          <p className="md:col-span-6 text-lg md:text-xl text-steel leading-relaxed">
            Sono Sabri Zaltni, full-stack developer. Ascolto cosa ti serve, lo progetto con te e lo costruisco: siti, e-commerce, web app e app per Mac.{" "}
            <span className="text-paper">Un solo referente, dall'idea alla messa online.</span>
          </p>
          <div className="md:col-span-6 flex flex-wrap gap-3 md:justify-end">
            <a href="#contatti" className="btn btn-primary">
              Parliamo del tuo progetto <Arrow className="w-4 h-4" />
            </a>
            <CVButton className="btn btn-ghost" />
          </div>
        </div>

        <dl className="hero-fade mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-3 border-t border-line" style={{ animationDelay: "750ms" }}>
          {facts.map((fact, i) => (
            <div key={fact.label} className={`pt-6 pb-2 sm:pr-8 ${i > 0 ? "sm:pl-8 sm:border-l border-line" : ""}`}>
              <dt className="label">{fact.label}</dt>
              <dd className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
