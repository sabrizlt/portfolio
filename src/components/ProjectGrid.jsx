import React from "react";
import ScrollReveal from "./ScrollReveal";
import { RevealImage, Line } from "./Reveal";

const base = import.meta.env.BASE_URL;

const apps = [
  {
    title: "Golden Era Barbers",
    category: "Web app su misura",
    desc: "Prenotazioni online per una barberia: il cliente sceglie operatore, servizio, data e orario in pochi passaggi.",
    tags: ["React", "Java Spring Boot", "PostgreSQL"],
    link: "https://appointment-geb.com",
    cta: "Visita il sito",
    cursor: "Visita",
    image: "projects/appointment.jpg",
  },
  {
    title: "Glass Organizer",
    category: "App per Mac · Progetto personale",
    desc: "Tiene in ordine la scrivania del Mac: trascini file e cartelle in pannelli di vetro e la scrivania resta pulita. Con widget per note, cose da fare, appunti copiati, calendario, meteo e stato del Mac.",
    tags: ["Swift", "SwiftUI", "macOS"],
    link: "https://github.com/sabrizlt/glass-organizer",
    cta: "Codice su GitHub",
    cursor: "Codice",
    image: "projects/glass-organizer.jpg",
    video: "projects/glass-organizer.mp4",
  },
];

const wordpress = [
  {
    title: "Scrocchia 80",
    category: "E-commerce · Norvegia",
    desc: "Il negozio online di un'attività norvegese che vende basi pizza, impasti pronti e prodotti artigianali, dal catalogo alla gestione degli ordini.",
    tags: ["WordPress", "WooCommerce"],
    link: "https://scrocchia80.no",
    cta: "Visita il sito",
    cursor: "Visita",
    image: "projects/scrocchia.jpg",
  },
  {
    title: "Love Quotes",
    category: "Sito per creator",
    desc: "La casa online di un digital creator con una grande community Instagram di aforismi: libro, negozio e contenuti del brand.",
    tags: ["WordPress", "CSS su misura"],
    link: "https://love-quotes.com",
    cta: "Visita il sito",
    cursor: "Visita",
    image: "projects/love-quotes.jpg",
  },
  {
    title: "Sakura Academy",
    category: "Sito per palestra · Biella",
    desc: "Il sito di un'accademia di arti marziali: corsi e orari, storia della scuola e richiesta della prova gratuita.",
    tags: ["WordPress"],
    link: "https://sakura-academy-biella.it",
    cta: "Visita il sito",
    cursor: "Visita",
    image: "projects/sakura.jpg",
  },
];

function Project({ project, index, number }) {
  const flip = index % 2 === 1;
  return (
    <article className="pb-10 md:pb-16">
      <Line className="mb-10 md:mb-16" />
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor={project.cursor || "Apri"}
        className="group grid gap-8 md:grid-cols-12 md:gap-12 md:items-center"
      >
        <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
          <div className="relative">
            <RevealImage
              src={base + project.image}
              video={project.video && base + project.video}
              alt={`${project.title}, anteprima`}
            />
            <span className="absolute left-0 bottom-0 h-[3px] w-0 bg-signal transition-all duration-700 ease-out group-hover:w-full" aria-hidden />
          </div>
        </div>

        <ScrollReveal delay={150} className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="label">{project.category}</span>
            <span className="text-sm tabular-nums text-steel/70">{number}</span>
          </div>
          <h3 className="mt-4 text-3xl md:text-5xl font-semibold tracking-[-0.01em]">{project.title}</h3>
          <p className="mt-5 text-steel text-lg leading-relaxed">{project.desc}</p>
          <p className="mt-6 text-sm text-paper/80">{project.tags.join("  /  ")}</p>
          <span className="mt-8 inline-flex items-center gap-3 text-sm font-medium uppercase tracking-[0.08em]">
            <span className="link-line pb-1">{project.cta}</span>
            <span className="text-signal transition-transform duration-300 group-hover:translate-x-1" aria-hidden>↗</span>
          </span>
        </ScrollReveal>
      </a>
    </article>
  );
}

function Group({ letter, title, intro, children }) {
  return (
    <div className="mt-6 md:mt-10 first:mt-0">
      <ScrollReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-10 md:pb-16">
        <div className="flex items-baseline gap-5">
          <span className="text-signal text-sm font-medium tabular-nums">{letter}</span>
          <h3 className="text-2xl md:text-4xl font-semibold tracking-[-0.01em]">{title}</h3>
        </div>
        <p className="text-steel md:max-w-sm md:text-right">{intro}</p>
      </ScrollReveal>
      {children}
    </div>
  );
}

export default function ProjectGrid() {
  return (
    <div>
      <Group letter="A" title="Web app e software" intro="Applicazioni su misura: prenotazioni, gestionali e app per Mac.">
        {apps.map((project, i) => (
          <Project key={project.title} project={project} index={i} number={`A.${i + 1}`} />
        ))}
        <article className="pb-10 md:pb-16">
          <Line className="mb-10 md:mb-14" />
          <ScrollReveal className="grid gap-6 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <span className="label">Software aziendale · Codice proprietario</span>
              <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight">Applicativi interni</h3>
            </div>
            <div className="md:col-span-5">
              <p className="text-steel text-lg leading-relaxed">
                Sviluppo e manutenzione di applicativi interni: flussi di dati, API JSON e database relazionali. Il codice non è pubblico.
              </p>
              <p className="mt-5 text-sm text-paper/80">React  /  PHP  /  SQL</p>
            </div>
          </ScrollReveal>
        </article>
      </Group>

      <Group letter="B" title="Siti WordPress" intro="Siti ed e-commerce per attività e creator, in Italia e all'estero.">
        {wordpress.map((project, i) => (
          <Project key={project.title} project={project} index={i} number={`B.${i + 1}`} />
        ))}
      </Group>
    </div>
  );
}
