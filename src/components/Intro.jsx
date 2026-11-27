import React, { useEffect, useState } from "react";

/* Sipario d'apertura: nome, linea rossa che si riempie, poi sale. Solo alla prima visita della sessione. */
export default function Intro() {
  const [stage, setStage] = useState(() =>
    sessionStorage.getItem("intro-visto") || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "show"
  );

  useEffect(() => {
    if (stage !== "show") return;
    sessionStorage.setItem("intro-visto", "1");
    document.documentElement.classList.add("intro-on");
    const t1 = setTimeout(() => setStage("leave"), 1300);
    const t2 = setTimeout(() => {
      setStage("done");
      document.documentElement.classList.remove("intro-on");
    }, 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.classList.remove("intro-on");
    };
  }, [stage]);

  if (stage === "done") return null;
  return (
    <div className={`intro ${stage === "leave" ? "is-leaving" : ""}`} aria-hidden>
      <div className="intro-inner">
        <p className="intro-name">
          <span>Sabri Zaltni</span>
        </p>
        <div className="intro-bar">
          <span />
        </div>
        <p className="label mt-4">Full-Stack Developer</p>
      </div>
    </div>
  );
}
