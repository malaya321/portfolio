import type { CSSProperties } from "react";
import { projects } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import StoreBadge from "./StoreBadge";
import { ArrowIcon } from "./icons";

const num = (n: number) => String(n).padStart(2, "0");

// On large screens the grid is 6 columns: the featured card takes 4, every other
// card 2. The closing "your project" tile fills whatever is left of the last row.
const closingSpan = ["lg:col-span-6", "lg:col-span-4", "lg:col-span-2"][(projects.length + 1) % 3];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="04" eyebrow="Projects" title="What I've built & shipped" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className={`panel tilt reveal flex flex-col p-6 ${
                i === 0 ? "md:col-span-2 lg:col-span-4" : "lg:col-span-2"
              }`}
              style={{ "--h": p.hue } as CSSProperties}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="hud">P/{num(i + 1)}</span>
                <span className="chip">{p.category}</span>
              </div>

              <h3
                className={`mt-6 font-display font-semibold text-white ${
                  i === 0 ? "text-2xl sm:text-3xl" : "text-xl"
                }`}
              >
                {p.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>

              {(p.playStore || p.appStore || p.web) && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {p.playStore && <StoreBadge store="play" href={p.playStore} />}
                  {p.appStore && <StoreBadge store="app" href={p.appStore} />}
                  {p.web && <StoreBadge store="web" href={p.web} />}
                </div>
              )}
            </article>
          ))}

          <a
            href="#contact"
            className={`panel tilt reveal group flex flex-col justify-between gap-6 p-6 md:col-span-2 ${closingSpan}`}
            style={{ "--h": 78 } as CSSProperties}
          >
            <span className="hud">P/{num(projects.length + 1)} · Open slot</span>
            <span className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Your project could be next.
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent2">
              Start a conversation
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
