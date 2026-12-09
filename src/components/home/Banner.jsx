import { ArrowDownIcon } from "@phosphor-icons/react";
import Reveal from "../motion/Reveal.jsx";
import WordReveal from "../motion/WordReveal.jsx";
import HeroContact from "./HeroContact.jsx";
import HeroIndex from "./HeroIndex.jsx";
import { useLang } from "../../i18n/LangContext.jsx";

export default function Banner() {
  const { t } = useLang();

  return (
    <section
      className="relative flex flex-col justify-between px-6 sm:px-14 pt-20 sm:pt-24 pb-8 sm:pb-14 min-h-svh"
      id="home"
    >
      {/* info row: hidden on phones, one row from sm up with contact pushed right */}
      <div className="hidden sm:flex sm:flex-wrap sm:items-end sm:justify-between gap-x-14 gap-y-4 border-b border-rule pb-3.5 text-[12px] text-ink-2">
        <div className="flex flex-wrap gap-x-14 gap-y-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs tracking-[0.14em] uppercase text-mute">
              {t.banner.based}
            </span>
            <span className="text-ink">Lenzburg, CH</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs tracking-[0.14em] uppercase text-mute">
              {t.banner.roleLabel}
            </span>
            <span className="text-ink">{t.banner.title}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs tracking-[0.14em] uppercase text-mute">
              {t.about.openToLabel}
            </span>
            <span className="text-ink">{t.about.openToValue}</span>
          </div>
        </div>
        <HeroContact label={t.nav.contact} copiedLabel={t.contact.copied} />
      </div>

      {/* title + caption */}
      <div className="pt-10 sm:pt-12">
        <h1 className="font-serif font-normal text-[clamp(96px,11vw,188px)] leading-[0.92] tracking-[-0.025em] m-0">
          <span className="block">
            <WordReveal delay={0.1}>Thalita</WordReveal>
          </span>
          <span className="block">
            <WordReveal delay={0.25}>
              <em className="italic text-accent">dos</em>
            </WordReveal>{" "}
            <WordReveal delay={0.4}>Reis</WordReveal>
          </span>
        </h1>

        <div className="grid grid-cols-[1fr_auto] md:grid-cols-3 gap-x-10 items-end">
          <div className="flex flex-col gap-5 mt-6">
            <Reveal delay={0.6} className="text-[13px] text-ink-2 max-w-[32ch]">
              <span>{t.banner.description}</span>{" "}
              <span>{t.banner.specialization}</span>
            </Reveal>
          </div>

          <Reveal
            delay={0.8}
            className="hidden md:flex justify-end md:col-start-3"
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("work")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              aria-label={t.banner.scrollDown}
              className="relative before:absolute before:-inset-3 before:content-[''] flex flex-col items-center gap-2 text-mute transition-colors duration-200 hover:text-accent"
            >
              <span className="font-mono text-xs tracking-[0.18em] uppercase [writing-mode:vertical-rl] rotate-180">
                {t.banner.scrollDown}
              </span>
              <ArrowDownIcon size={12} />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.9} className="mt-8">
          <HeroIndex />
        </Reveal>
      </div>
    </section>
  );
}
