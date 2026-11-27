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
import Logo from "./components/Logo";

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
  { label: "GitHub", handle: "@sabrizlt", note: "Codice e progetti", href: "https://github.com/sabrizlt" },
  { label: "LinkedIn", handle: "Sabri Zaltni", note: "Esperienze e lavoro", href: "https://www.linkedin.com/in/sabri-zaltni-704310270/" },
  { label: "Instagram", handle: "@sabri.zlt", note: "Dietro le quinte", href: "https://www.instagram.com/sabri.zlt/" },
  { label: "Facebook", handle: "sabri.zaltini", note: "Per restare in contatto", href: "https://www.facebook.com/sabri.zaltini/?locale=it_IT" },
];

const pagine = [
  { href: "#progetti", label: "Progetti" },
  { href: "#about", label: "Percorso" },
  { href: "#technologie", label: "Tecnologie" },
  { href: "#social", label: "Social" },
  { href: "#contatti", label: "Contatti" },
];

function Social() {
  return (
    <section id="social" className="py-20 md:py-32">
      <SectionHeading index="04" label="Social" title="Seguimi mentre costruisco" accent="." />
      <ul className="border-t border-line">
        {socials.map((social, i) => (
          <ScrollReveal as="li" key={social.label} delay={i * 80} className="border-b border-line">
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Apri"
              className="social-row group grid grid-cols-12 items-center gap-4 py-6 md:py-8"
            >
              <span className="col-span-1 text-sm tabular-nums text-steel/70">0{i + 1}</span>
              <span className="col-span-7 md:col-span-5 font-display text-3xl md:text-6xl font-semibold tracking-[-0.01em] transition-transform duration-500 group-hover:translate-x-3">
                {social.label}
              </span>
              <span className="hidden md:block md:col-span-3 text-steel">{social.note}</span>
              <span className="col-span-4 md:col-span-3 flex items-center justify-end gap-4 text-steel group-hover:text-paper transition-colors">
                <span className="hidden sm:inline">{social.handle}</span>
                <span className="text-signal text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden>↗</span>
              </span>
            </a>
          </ScrollReveal>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line pt-16 md:pt-24 pb-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#top" className="group inline-flex items-center gap-3 font-display text-2xl font-semibold">
            <Logo className="w-8 h-8 transition-transform duration-500 group-hover:rotate-90" />
            Sabri Zaltni
          </a>
          <p className="mt-5 max-w-sm text-steel leading-relaxed">
            Full-stack developer. Siti, e-commerce, web app e app per Mac, fatti su misura da Comiso per clienti in Italia e all'estero.
          </p>
        </div>
        <nav className="md:col-span-2" aria-label="Pagina">
          <p className="label">Pagina</p>
          <ul className="mt-5 space-y-2.5">
            {pagine.map((item) => (
              <li key={item.href}><a href={item.href} className="link-line pb-0.5 hover:text-paper">{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="label">Social</p>
          <ul className="mt-5 space-y-2.5">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 hover:text-paper">{social.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="label">Scrivimi</p>
          <a href="mailto:sabrizaltni@gmail.com" className="mt-5 inline-block link-line pb-0.5 hover:text-paper">sabrizaltni@gmail.com</a>
          <p className="mt-2.5 flex items-center gap-3 text-steel">
            <span className="pulse" aria-hidden />
            Disponibile per nuovi progetti
          </p>
        </div>
      </div>

      <p aria-hidden className="mt-20 md:mt-28 font-display font-semibold text-[16vw] md:text-[11.5rem] leading-[0.9] tracking-[-0.02em] text-steel/15 select-none whitespace-nowrap overflow-hidden">
        Sabri Zaltni<span className="text-signal">.</span>
      </p>

      <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-steel border-t border-line pt-6">
        <p>© 2026 Sabri Zaltni · Comiso, Sicilia</p>
        <a href="#top" className="group inline-flex items-center gap-2 hover:text-paper transition-colors">
          Torna su <span className="text-signal transition-transform duration-300 group-hover:-translate-y-1" aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  );
}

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

        <Social />

        <Contatti>
          <ScrollReveal>
            <div className="flex items-center gap-4 border-t border-line pt-5">
              <span className="label text-signal!">05</span>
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

        <Footer />
      </main>
    </div>
  );
}
