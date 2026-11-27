import React from "react";
import ScrollReveal from "./ScrollReveal";

const groups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend", items: ["PHP", "Java", "Spring Boot", "API REST"] },
  { title: "Database", items: ["SQL", "MySQL", "PostgreSQL"] },
  { title: "App", items: ["Swift", "SwiftUI", "React Native"] },
  { title: "CMS ed e-commerce", items: ["WordPress", "WooCommerce"] },
];

export default function Technologie() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 border-t border-line">
      {groups.map((group, i) => (
        <ScrollReveal
          key={group.title}
          delay={i * 70}
          className={`py-8 pr-6 border-line ${i > 0 ? "md:border-l md:pl-6" : ""} ${i % 2 === 1 ? "border-l pl-6 md:pl-6" : ""} ${
            i >= 2 ? "border-t md:border-t-0" : ""
          }`}
        >
          <h3 className="label">{group.title}</h3>
          <ul className="mt-5 space-y-2.5">
            {group.items.map((item) => (
              <li key={item} className="text-lg">{item}</li>
            ))}
          </ul>
        </ScrollReveal>
      ))}
    </div>
  );
}
