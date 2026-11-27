import React, { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { id: "progetti", label: "Progetti" },
  { id: "about", label: "Percorso" },
  { id: "technologie", label: "Tecnologie" },
  { id: "social", label: "Social" },
  { id: "contatti", label: "Contatti" },
];

export default function Navbar() {
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur-md border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="group flex items-center gap-3 font-display font-semibold tracking-tight">
          <Logo className="w-6 h-6 transition-transform duration-500 group-hover:rotate-90" />
          Sabri Zaltni
        </a>
        <div className="flex items-center gap-5 md:gap-9">
          {links.map(({ id, label }, i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`text-sm transition-colors ${active === id ? "text-paper" : "text-steel hover:text-paper"} ${
                id === "contatti" ? "" : "hidden sm:inline"
              }`}
            >
              <span className={`hidden md:inline mr-1.5 text-xs ${active === id ? "text-signal" : "text-steel/60"}`}>
                0{i + 1}
              </span>
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
