import React from "react";
import ScrollReveal from "./ScrollReveal";
import useScrollScene from "./useScrollScene";

const claim = "Mi piace trasformare idee e necessità in soluzioni semplici, funzionali e curate nei dettagli.";

const timeline = [
  { date: "Nov 2023 — oggi", role: "Full-Stack Developer", place: "Technoparts S.r.l.", detail: "Sviluppo e ottimizzazione di applicativi interni." },
  { date: "2024 — oggi", role: "Progetti per clienti e personali", place: "Freelance", detail: "Siti, e-commerce e applicazioni, anche per l'estero." },
  { date: "2022 — 2023", role: "Full-Stack Development", place: "Epicode", detail: "L'inizio del mio percorso nello sviluppo." },
];

export default function AboutSection() {
  const ref = useScrollScene((root, gsap) => {
    gsap.to(root.querySelectorAll(".fw"), {
      color: "#ededee",
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: root.querySelector(".fill-words"), start: "top 85%", end: "bottom 45%", scrub: true },
    });
  });

  return (
    <div ref={ref} className="grid gap-14 md:grid-cols-12 md:gap-12">
      <ScrollReveal className="md:col-span-6 space-y-6 text-lg md:text-xl text-steel leading-relaxed">
        <p className="fill-words font-display text-paper text-2xl md:text-4xl leading-snug" aria-label={claim}>
          {claim.split(" ").map((word, i) => (
            <React.Fragment key={i}>
              <span className="fw" aria-hidden>{word}</span>{" "}
            </React.Fragment>
          ))}
        </p>
        <p>
          Oggi lavoro alla Technoparts S.r.l., dove sviluppo applicativi interni. Nel tempo ho lavorato su applicazioni web e mobile, database, API e sistemi che richiedono una gestione attenta dei dati.
        </p>
        <p>Parlare con le persone e costruire ciò che serve davvero è la parte che preferisco.</p>
      </ScrollReveal>

      <ScrollReveal as="ol" delay={100} className="md:col-span-5 md:col-start-8">
        {timeline.map((item) => (
          <li key={item.date} className="group border-t border-line py-6 last:border-b">
            <div className="flex items-center justify-between gap-4">
              <span className="label">{item.date}</span>
              <span className="w-1.5 h-1.5 bg-steel/50 transition-colors group-hover:bg-signal" aria-hidden />
            </div>
            <p className="mt-3 text-lg font-medium">{item.role}</p>
            <p className="text-steel">{item.place}</p>
            <p className="mt-2 text-steel/80 text-sm">{item.detail}</p>
          </li>
        ))}
      </ScrollReveal>
    </div>
  );
}
