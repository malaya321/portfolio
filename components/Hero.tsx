import type { CSSProperties } from "react";
import Image from "next/image";
import { profile, skillGroups } from "@/data/portfolio";
import { ChannelIcons } from "./channels";
import { ArrowIcon } from "./icons";

// Stagger position for the load-in animation (.rise in globals.css).
const rise = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  const readouts = [
    ["Base", profile.location],
    ["Coordinates", profile.coords],
    ["Experience", profile.experience.split(" ").slice(0, 2).join(" ")],
  ];
  const ticker = skillGroups.flatMap((g) => g.items.slice(0, 3));

  return (
    <section className="relative overflow-clip">
      <div className="relative">
        <div className="floor" aria-hidden="true" />

        <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p
              className="rise hud inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 !text-gray-200"
              style={rise(0)}
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-signal shadow-[0_0_12px] shadow-signal" />
              Available for new opportunities
            </p>

            <h1 className="rise mt-8" style={rise(1)}>
              <span className="hud block">Hi, I&apos;m</span>
              <span className="holo-text mt-3 block font-display text-[clamp(3rem,11.5vw,7rem)] font-bold uppercase leading-none tracking-tight">
                {first}
              </span>
              <span className="mt-3 block font-display text-xl font-medium text-gray-300 sm:text-3xl">
                {rest.join(" ")}
              </span>
              <span className="sr-only"> — {profile.roles.join(", ")}</span>
            </h1>

            <p
              className="rise mt-6 flex items-center gap-3 font-mono text-base text-accent2 sm:text-lg"
              style={rise(2)}
              aria-hidden="true"
            >
              <span className="text-muted">&gt;</span>
              <span className="rotator" style={{ "--count": profile.roles.length } as CSSProperties}>
                {profile.roles.map((r, i) => (
                  <span key={r} style={{ "--i": i } as CSSProperties}>
                    {r}
                  </span>
                ))}
              </span>
            </p>

            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={rise(3)}>
              {profile.intro}
            </p>

            <div className="rise mt-8 flex flex-wrap items-center gap-4" style={rise(4)}>
              <a href="#projects" className="btn group">
                View my work
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="btn-ghost">
                Get in touch
              </a>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} download className="btn-ghost">
                  Résumé
                </a>
              )}
            </div>

            <dl
              className="rise mt-10 grid max-w-xl grid-cols-2 divide-x divide-white/10 border-y border-white/10 sm:grid-cols-3"
              style={rise(5)}
            >
              {readouts.map(([label, value]) => (
                <div
                  key={label}
                  className={`px-4 py-3 first:pl-0 ${label === "Coordinates" ? "hidden sm:block" : ""}`}
                >
                  <dt className="hud">{label}</dt>
                  <dd className="mt-1 font-mono text-xs text-gray-200">
                    {/* "a · b" becomes two lines */}
                    {value.split(" · ").map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rise mt-8" style={rise(6)}>
              <ChannelIcons />
            </div>
          </div>

          {/* Orbital core: rings and skill labels circling the portrait */}
          <div
            className="core rise mx-auto lg:mx-0 lg:justify-self-end"
            style={rise(3)}
            role="img"
            aria-label={`Portrait of ${profile.name}`}
          >
            <div className="orbit orbit-ticks" />
            <div className="orbit orbit-track" />
            {profile.orbit.map((label, i) => (
              <div
                key={label}
                className="orbit orbit-carrier"
                // Spread the labels evenly around the 32s orbit.
                style={{ "--delay": `${(-32 / profile.orbit.length) * i}s` } as CSSProperties}
              >
                <span className="chip whitespace-nowrap !border-accent2/30 !bg-[#0a0c14] !text-accent2">
                  {label}
                </span>
              </div>
            ))}
            <div className="orbit orbit-arc" />
            <div className="core-photo">
              <Image
                src="/malaya-profile.jpg"
                alt=""
                width={128}
                height={128}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Skills ticker */}
      <div className="marquee border-y border-white/10 py-5" aria-hidden="true">
        {[0, 1].map((track) => (
          <div key={track}>
            {ticker.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-12 whitespace-nowrap font-display text-2xl font-semibold uppercase sm:text-4xl"
              >
                <span className="outline-text">{skill}</span>
                <span className="text-base text-accent2">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
