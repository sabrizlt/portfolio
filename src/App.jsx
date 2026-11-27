import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectGrid from "./components/ProjectGrid";
import AboutSection from "./components/AboutSection";
import ScrollReveal from "./components/ScrollReveal";
import SectionHeading from "./components/SectionHeading";
import Technologie from "./components/Technologie";
import CustomCursor from "./components/CustomCursor";
import Intro from "./components/Intro";
import useScrollScene from "./components/useScrollScene";

const services = ["Siti web", "E-commerce", "Web app", "App per Mac", "Gestionali", "API e database"];

function Marquee() {
  const row = [...services, ...services];
  // Lo scroll spinge la fascia di lato, sopra lo scorrimento continuo.
  const ref = useScrollScene((root, gsap) => {
    gsap.fromTo(root.firstElementChild, { xPercent: 4 }, {
      xPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.6 },
    });
  });
  return (
    <div ref={ref} className="overflow-hidden border-y border-line py-6 md:py-8" aria-label={services.join(", ")}>
      <div aria-hidden>
      <div className="marquee">
        {[0, 1].map((copy) =>
          row.map((service, i) => (
            <span key={`${copy}-${i}`} className="flex items-center shrink-0">
              <span className="outline-text text-4xl md:text-7xl font-semibold tracking-[-0.01em] px-6 md:px-10">{service}</span>
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 bg-signal shrink-0" />
            </span>
          ))
        )}
      </div>
      </div>
    </div>
  );
}

function Contatti({ children }) {
  // Il titolo dei contatti cresce e "Parliamone" arriva da destra mentre scorri.
  const ref = useScrollScene((root, gsap) => {
    const scroll = { trigger: root, start: "top 90%", end: "top 30%", scrub: 0.8 };
    gsap.fromTo(root.querySelector("h2"), { scale: 0.86, transformOrigin: "left bottom" }, { scale: 1, ease: "none", scrollTrigger: scroll });
    gsap.fromTo(root.querySelector(".slide-in"), { xPercent: 35 }, { xPercent: 0, ease: "none", scrollTrigger: scroll });
  });
  return <section ref={ref} id="contatti" className="py-20 md:py-32 overflow-hidden">{children}</section>;
}

const socials = [
  { label: "GitHub", href: "https://github.com/sabrizlt" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sabri-zaltni-704310270/" },
  { label: "Instagram", href: "https://www.instagram.com/sabri.zlt/" },
  { label: "Facebook", href: "https://www.facebook.com/sabri.zaltini/?locale=it_IT" },
];

export default function App() {
  return (
    <div id="top" className="relative min-h-screen font-sans bg-ink">
      <Intro />
      <CustomCursor />
      <Navbar />

      <Hero />
      <Marquee />

      <main className="max-w-7xl mx-auto px-5 md:px-10">
        <section id="progetti" className="py-20 md:py-32">
          <SectionHeading index="01" label="Progetti" title="Lavori scelti, per clienti e per me" accent="." />
          <ProjectGrid />
        </section>

        <section id="about" className="py-20 md:py-32">
          <SectionHeading index="02" label="Percorso" title="Dal codice alle persone, e ritorno" accent="." />
          <AboutSection />
        </section>

        <section id="technologie" className="py-20 md:py-32">
          <SectionHeading index="03" label="Tecnologie" title="Gli strumenti che uso ogni giorno" accent="." />
          <Technologie />
        </section>

        <Contatti>
          <ScrollReveal>
            <div className="flex items-center gap-4 border-t border-line pt-5">
              <span className="label text-signal!">04</span>
              <span className="label">Contatti</span>
            </div>
            <h2 data-cursor="Scrivimi" className="mt-10 text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-semibold tracking-[-0.02em] leading-[1.02]">
              Hai un progetto?
              <br />
              <span className="slide-in inline-block">
                <span className="text-steel">Parliamone</span>
                <span className="text-signal">.</span>
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100} className="mt-14 md:mt-20 grid gap-10 md:grid-cols-12 md:items-end">
            <p className="md:col-span-5 text-lg text-steel leading-relaxed">
              Lavoro da Comiso, in Sicilia, e da remoto con clienti in Italia e all'estero. Di solito rispondo entro poche ore.
            </p>
            <div className="md:col-span-7 md:text-right">
              <a href="mailto:sabrizaltni@gmail.com" className="group inline-flex items-center gap-4 text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight">
                <span className="link-line pb-2">sabrizaltni@gmail.com</span>
                <span className="text-signal transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden>→</span>
              </a>
              <p className="mt-4">
                <a href="tel:+3933485575390" className="text-steel hover:text-paper transition-colors">+39 334 855 75390</a>
              </p>
            </div>
          </ScrollReveal>
        </Contatti>

        <footer className="border-t border-line py-8 flex flex-col sm:flex-row justify-between items-center gap-5 text-sm text-steel">
          <p className="flex items-center gap-3">
            <span className="w-2 h-2 bg-signal" aria-hidden />© 2026 Sabri Zaltni
          </p>
          <div className="flex flex-wrap justify-center gap-7">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 hover:text-paper">
                {social.label}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
