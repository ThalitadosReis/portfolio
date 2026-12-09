import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";
import { siteData } from "../../data/siteData.js";

const links = [
  { label: "Email", href: `mailto:${siteData.email}`, Icon: EnvelopeSimpleIcon },
  { label: "GitHub", href: siteData.github, Icon: GithubLogoIcon, external: true },
  {
    label: "LinkedIn",
    href: siteData.linkedin,
    Icon: LinkedinLogoIcon,
    external: true,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex flex-col sm:flex-row justify-between items-center gap-3 px-6 sm:px-14 py-6 border-t border-rule font-mono text-xs text-ink-2">
      <div>
        © {year} · {siteData.name}
      </div>

      <div className="flex items-center gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            aria-label={link.label}
            className="relative before:absolute before:-inset-x-2 before:-inset-y-3.5 before:content-[''] text-mute hover:text-accent transition-colors duration-200"
          >
            <link.Icon size={14} />
          </a>
        ))}
      </div>
    </footer>
  );
}
