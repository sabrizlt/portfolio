import React, { useEffect, useRef, useState } from "react";

/* true quando l'elemento è nello schermo: si rianima ogni volta che ci rientra. */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* Titolo che sale parola per parola. */
export function RevealWords({ text, as: Tag = "h2", className = "", accent }) {
  const [ref, inView] = useInView(0.3);
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={`${className} ${inView ? "is-in" : ""}`} aria-label={text}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="word" aria-hidden>
            <span style={{ transitionDelay: `${i * 55}ms` }}>
              {word}
              {accent && i === words.length - 1 && <span className="text-signal">{accent}</span>}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/* Linea che si disegna da sinistra a destra. */
export function Line({ className = "" }) {
  const [ref, inView] = useInView(0.5);
  return <div ref={ref} className={`draw-line ${inView ? "is-in" : ""} ${className}`} aria-hidden />;
}

/* Immagine che si scopre dal basso, con un leggero parallasse mentre scorri. */
export function RevealImage({ src, alt, video }) {
  const [ref, inView] = useInView(0.2);
  const img = useRef(null);
  const clip = useRef(null);

  // Il video gira solo quando la card è nello schermo.
  useEffect(() => {
    const v = clip.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (!node || !img.current) return;
      const box = node.getBoundingClientRect();
      const progress = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.current.style.setProperty("--py", `${(progress * -6).toFixed(2)}%`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);

  return (
    <div ref={ref} className={`reveal-image ${inView ? "is-in" : ""}`}>
      <img ref={img} src={src} alt={alt} loading="lazy" />
      {video && (
        <video ref={clip} src={video} poster={src} muted loop playsInline preload="metadata" aria-label={alt} />
      )}
    </div>
  );
}
