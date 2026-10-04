import { profile } from "@/data/portfolio";
import { ChannelIcons } from "./channels";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row">
        <p className="hud text-center leading-relaxed sm:text-left">
          © {year} {profile.name} · Built with Next.js &amp; Tailwind CSS · Bhubaneswar, India
        </p>
        <ChannelIcons />
      </div>
    </footer>
  );
}
