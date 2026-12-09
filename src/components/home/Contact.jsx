import { ArrowUpRightIcon } from "@phosphor-icons/react";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { useCopyEmail } from "../../hooks/useCopyEmail.js";
import { siteData } from "../../data/siteData.js";
import SectionHeading from "../ui/SectionHeading.jsx";

export default function Contact() {
  const { t } = useLang();
  const { copied, copy: copyEmail } = useCopyEmail();

  const contactItems = [
    {
      label: "Email",
      href: `mailto:${siteData.email}`,
      value: siteData.email,
      copy: true,
    },
    {
      label: "GitHub",
      href: siteData.github,
      value: "@ThalitadosReis",
    },
    {
      label: "LinkedIn",
      href: siteData.linkedin,
      value: "in/thalitadosreis",
    },
  ];

  return (
    <section
      id="contact"
      className="px-6 sm:px-14 pt-16 sm:pt-24 pb-10 sm:pb-14 bg-paper"
    >
      <SectionHeading label={`03 / ${t.contact.eyebrow}`} className="mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-16 gap-y-10 items-end">
        <div>
          <Reveal>
            <h2 className="font-serif font-normal text-[clamp(72px,11vw,168px)] leading-[0.92] tracking-[-0.03em] m-0 my-6 text-ink">
              <span>{t.contact.line1}</span>
              <br />
              <em className="italic text-accent">{t.contact.line2}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[56ch] text-ink-2 text-[17px] leading-snug">
              {t.contact.sub}
            </p>
          </Reveal>
          <Reveal
            delay={0.16}
            className="flex gap-4 items-center flex-wrap mt-8"
          >
            <a
              href={`mailto:${siteData.email}`}
              className="inline-flex items-center group bg-ink text-bg font-serif italic text-[22px] rounded-full gap-3.5 py-4 px-7 transition-transform duration-250 motion-reduce:transition-none hover:-translate-y-[3px]"
            >
              <span>{t.contact.sendEmail}</span>
              <span className="transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1 group-hover:-translate-y-[3px]">
                <ArrowUpRightIcon size={20} />
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal
          delay={0.24}
          className="flex flex-col border-t border-rule mt-2 md:mt-0 md:border-t-0 md:border-l md:border-rule md:pl-10 min-w-[200px]"
        >
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="relative flex flex-col gap-1.5 border-b border-rule py-5"
            >
              <span
                aria-live="polite"
                className={`font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                  item.copy && copied ? "text-accent" : "text-mute"
                }`}
              >
                {item.copy && copied ? t.contact.copied : item.label}
                {item.copy && !copied && (
                  <span className="normal-case tracking-normal">
                    {" "}
                    · {t.contact.copyHint}
                  </span>
                )}
              </span>
              {item.copy ? (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="cursor-pointer self-start border-none bg-transparent p-0 text-left text-[14px] text-ink hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
                >
                  {item.value}
                </button>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
                >
                  {item.value}
                </a>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
