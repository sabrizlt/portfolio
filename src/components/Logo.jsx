import React from "react";

/* Il segno di Irbas, piatto e rosso: una barra fra due archi. */
export default function Logo({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <path d="M9.5 8.5a10.5 10.5 0 0 0 0 15" stroke="#c8102e" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M22.5 8.5a10.5 10.5 0 0 1 0 15" stroke="#c8102e" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="14" y="4" width="4" height="24" rx="2" fill="#c8102e" />
    </svg>
  );
}
