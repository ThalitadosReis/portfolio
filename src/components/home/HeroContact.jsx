import { useCopyEmail } from "../../hooks/useCopyEmail.js";
import { siteData } from "../../data/siteData.js";

// Contact cell in the hero info row: click copies the address.
export default function HeroContact({ label, copiedLabel }) {
  const { copied, copy } = useCopyEmail();

  return (
    <div className="flex flex-col gap-1 sm:items-end">
      <span
        aria-live="polite"
        className={`text-xs tracking-[0.14em] uppercase transition-colors ${
          copied ? "text-accent" : "text-mute"
        }`}
      >
        {copied ? copiedLabel : label}
      </span>
      <button
        type="button"
        onClick={copy}
        className="cursor-pointer border-none bg-transparent p-0 text-left text-[12px] text-ink transition-colors duration-200 hover:text-accent sm:text-right"
      >
        {siteData.email}
      </button>
    </div>
  );
}
