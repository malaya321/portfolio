import type { CSSProperties } from "react";
import { skillGroups } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="03" eyebrow="Skills" title="What I work with" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            // Each card's glow steps along the spectrum: cyan → violet → pink.
            <div key={group.title} className="panel reveal p-6" style={{ "--h": 186 + i * 28 } as CSSProperties}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-white">{group.title}</h3>
                <span className="hud">{String(group.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
