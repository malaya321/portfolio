import { GooglePlayIcon, AppleIcon, ArrowIcon } from "./icons";

const config = {
  play: { label: "Google Play", platform: "Android", Icon: GooglePlayIcon },
  app: { label: "App Store", platform: "iOS", Icon: AppleIcon },
  web: { label: "Live site", platform: "Web", Icon: ArrowIcon },
};

export default function StoreBadge({
  store,
  href,
}: {
  store: keyof typeof config;
  href: string;
}) {
  const { label, platform, Icon } = config[store];

  // No real URL yet ("#"): show the platform as a plain tag rather than a dead button.
  if (href === "#" || href === "") {
    return (
      <span className="chip inline-flex items-center gap-2">
        <Icon className="h-3.5 w-3.5" />
        {platform}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="chip inline-flex items-center gap-2 !border-accent2/40 !text-white transition-colors hover:!bg-accent2/10"
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
