import type { CSSProperties } from "react";
import { education, experience } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

// Highlights figures such as "20%", "85%+", "4+" or "24/7" inside a sentence.
const withMetrics = (text: string) =>
  text.split(/(\d+(?:\/\d+|%\+?|\+))/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-accent2">
        {part}
      </strong>
    ) : (
      part
    ),
  );

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="02" eyebrow="Experience" title="Where I've worked" />

        {experience.map((job) => (
          <div key={job.company} className="grid gap-5 lg:grid-cols-3">
            <div className="panel reveal p-6 lg:sticky lg:top-28 lg:self-start">
              <p className="hud !text-accent2">{job.period}</p>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">{job.role}</h3>
              <p className="mt-2 text-gray-300">{job.company}</p>
              <p className="hud mt-5">{job.location}</p>
            </div>

            <ol className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
              {job.points.map((point, i) => (
                <li key={i} className="panel reveal p-5">
                  <span className="hud !text-accent2">Log {String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">{withMetrics(point)}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {education.map((e) => (
            <div key={e.degree} className="panel reveal p-6" style={{ "--h": 265 } as CSSProperties}>
              <p className="hud !text-accent">Education · {e.period}</p>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{e.degree}</h3>
              <p className="mt-2 text-gray-300">{e.school}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
