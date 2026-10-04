import type { CSSProperties } from "react";
import { about } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="01" eyebrow="About" title="Who I am" />
        <div className="grid gap-10 lg:grid-cols-5">
          <p className="reveal text-lg leading-relaxed text-gray-300 lg:col-span-3">
            {about.summary}
          </p>
          <dl className="grid grid-cols-2 gap-4 lg:col-span-2">
            {about.highlights.map((h) => (
              <div key={h.label} className="panel reveal flex flex-col-reverse p-6">
                <dt className="hud mt-2">{h.label}</dt>
                <dd className="holo-text font-display text-4xl font-bold">
                  {/* The number is drawn by CSS (.count) so it can count up on scroll. */}
                  <span className="count" style={{ "--n": h.value } as CSSProperties} aria-hidden="true" />
                  <span aria-hidden="true">{h.suffix}</span>
                  <span className="sr-only">
                    {h.value}
                    {h.suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
