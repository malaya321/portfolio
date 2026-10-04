import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./icons";

const newTab = { target: "_blank", rel: "noopener noreferrer" };

// The one list of contact links — Hero, Contact and Footer all render from it.
export const channels = [
  { on: profile.email, label: "Email", text: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon, props: {} },
  { on: profile.phone, label: "Phone", text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: PhoneIcon, props: {} },
  { on: profile.linkedin, label: "LinkedIn", text: "Connect with me", href: profile.linkedin, Icon: LinkedInIcon, props: newTab },
  { on: profile.github, label: "GitHub", text: "View my code", href: profile.github, Icon: GitHubIcon, props: newTab },
].filter((c) => c.on);

// Icon-only row of the links above (phone left out).
export function ChannelIcons() {
  return (
    <div className="flex items-center gap-3">
      {channels
        .filter((c) => c.label !== "Phone")
        .map(({ label, href, Icon, props }) => (
          <a
            key={label}
            href={href}
            {...props}
            aria-label={label}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-accent2/60 hover:text-white hover:shadow-[0_0_20px_-6px] hover:shadow-accent2"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
    </div>
  );
}
