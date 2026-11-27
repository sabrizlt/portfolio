import React from "react";

/* Freccia dritta e sottile. Al passaggio del mouse esce e ne rientra un'altra. */
function Shape({ up }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
      {up ? <path d="M12 20V4M5 11l7-7 7 7" /> : <path d="M4 12h16M13 5l7 7-7 7" />}
    </svg>
  );
}

export default function Arrow({ up = false, className = "" }) {
  return (
    <span className={`arrow-swap ${up ? "is-up" : ""} ${className}`} aria-hidden>
      <Shape up={up} />
      <Shape up={up} />
    </span>
  );
}
