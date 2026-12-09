import ProfilePhoto from "./ProfilePhoto.jsx";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { siteData } from "../../data/siteData.js";
import SectionHeading from "../ui/SectionHeading.jsx";

function Meta({ label, value }) {
  return (
    <div className="flex flex-col gap-1 text-[13px]">
      <span className="text-mute text-xs tracking-[0.14em] uppercase">
        {label}
      </span>
      <span className="text-ink">{value}</span>
    </div>
  );
}

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="px-6 sm:px-14 py-16 sm:py-20">
      <SectionHeading label={`02 / ${t.about.eyebrow}`} title={t.about.title} />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr_1fr] gap-9 md:gap-x-14 items-start">
        <Reveal>
          <ProfilePhoto />
        </Reveal>

        <div className="flex flex-col gap-7 min-w-0">
          <Reveal>
            <p className="m-0 text-ink font-serif text-[clamp(22px,2.5vw,26px)] leading-[1.4] first-letter:text-[1.4em] first-letter:italic">
              {t.about.paragraph1}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="m-0 text-ink font-serif text-[clamp(22px,2.5vw,26px)] leading-[1.4] first-letter:text-[1.4em] first-letter:italic">
              {t.about.paragraph2}
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-5">
            <div className="w-full text-xs tracking-[0.14em] uppercase text-mute mb-3">
              {t.about.toolsLabel}
            </div>
            <ul className="list-none m-0 p-0 flex flex-wrap gap-x-5 gap-y-1.5">
              {siteData.skills.map((s) => (
                <li key={s} className="font-mono text-[13px] text-ink-2">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="hidden md:flex flex-col gap-7">
          <Meta label={t.about.nameLabel} value="Thalita dos Reis" />
          <Meta label={t.banner.based} value="Lenzburg, CH" />
          <Meta label={t.about.studyingLabel} value={t.about.studyingValue} />
          <Meta label={t.about.languagesLabel} value={siteData.languages} />
        </Reveal>
      </div>
    </section>
  );
}
