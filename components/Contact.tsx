import type { CSSProperties } from "react";
import { profile } from "@/data/portfolio";
import { channels } from "./channels";
import SectionHeading from "./SectionHeading";
import { ArrowIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading index="05" eyebrow="Contact" title="Let's build what's next" />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            {channels.map(({ label, text, href, Icon, props }) => (
              <a key={label} href={href} {...props} className="panel reveal group flex items-center gap-4 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-accent2">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="hud block">{label}</span>
                  <span className="mt-1 block truncate text-gray-100">{text}</span>
                </span>
                <ArrowIcon className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-accent2" />
              </a>
            ))}
          </div>

          <div
            className="panel reveal flex flex-col justify-center p-10 text-center"
            style={{ "--h": 265 } as CSSProperties}
          >
            <p className="hud !text-accent2">Open channel</p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
              Have a project in mind?
            </h3>
            <p className="mt-4 leading-relaxed text-muted">
              I&apos;m open to new roles, freelance projects and interesting collaborations — React Native
              apps, React.js dashboards, or the Spring Boot services behind them. Drop me a line and
              I&apos;ll get back to you within a day.
            </p>
            <a href={`mailto:${profile.email}`} className="btn group mt-8 self-center">
              Say hello
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
