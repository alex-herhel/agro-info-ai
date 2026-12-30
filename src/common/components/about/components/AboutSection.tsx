import type { ReactNode } from "react";

import { aboutListStyle, aboutSectionStyle, aboutSectionTitleStyle } from "../styles";

type AboutSectionProps = { title: string; items: ReactNode[] };

export function AboutSection({ title, items }: AboutSectionProps) {
  return (
    <section className={aboutSectionStyle}>
      <h3 className={aboutSectionTitleStyle}>{title}</h3>
      <ul className={aboutListStyle}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
