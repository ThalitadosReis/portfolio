import { useId, useState } from "react";
import { ArrowUpRightIcon, PlusIcon } from "@phosphor-icons/react";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../../i18n/LangContext.jsx";
import { firstSentence } from "../../data/projectsData.js";

export default function ProjectDrawer({ project, num, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  // the screenshot is only requested once the drawer has been opened
  const [opened, setOpened] = useState(defaultOpen);
  const [imageFailed, setImageFailed] = useState(false);
  const { t } = useLang();
  const panelId = useId();

  return (
    <Reveal>
      <div className="group grid grid-cols-[32px_minmax(0,1fr)_30px] sm:grid-cols-[44px_minmax(0,1fr)_44px] md:grid-cols-[60px_minmax(0,1.2fr)_60px] gap-x-4 md:gap-x-6 items-center py-5 md:py-[26px] border-t border-rule">
        {/* header: a real button so it works with keyboard and screen readers */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            setOpen((v) => !v);
            setOpened(true);
          }}
          className="col-span-3 grid grid-cols-subgrid items-center gap-x-4 md:gap-x-6 w-full text-left bg-transparent border-0 p-0 text-inherit cursor-pointer"
        >
          <span className="font-serif italic text-[22px] text-mute leading-none">
            {num}
          </span>

          <span className="flex flex-col min-w-0">
            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-serif font-normal text-[clamp(30px,4vw,52px)] leading-none tracking-[-0.015em] text-ink [overflow-wrap:anywhere]">
                {project.title}
              </span>
              {project.caseStudy && (
                <span className="font-mono text-xs tracking-[0.14em] uppercase text-mute border border-rule-strong rounded-full px-2 py-0.5">
                  {t.projects.caseStudy}
                </span>
              )}
            </span>
            {/* one-line summary while closed; folds away as the panel opens */}
            <span
              aria-hidden={open}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                open
                  ? "grid-rows-[0fr] opacity-0"
                  : "grid-rows-[1fr] opacity-100"
              }`}
            >
              <span className="min-h-0 overflow-hidden">
                <span className="block pt-2.5 text-[14px] leading-snug text-mute max-w-[80ch]">
                  {firstSentence(project.description)}
                </span>
              </span>
            </span>
          </span>

          {/* indicator */}
          <span
            aria-hidden="true"
            className={`justify-self-end w-[30px] h-[30px] border border-rule-strong rounded-full flex items-center justify-center transition-[background,color] duration-250 group-hover:bg-ink group-hover:text-bg ${
              open ? "bg-ink text-bg" : ""
            }`}
          >
            <PlusIcon
              size={14}
              className={`transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                open ? "rotate-45" : "rotate-0"
              }`}
            />
          </span>
        </button>

        {/* expandable panel (inert while closed: no tab stops, hidden from AT) */}
        <div
          id={panelId}
          role="region"
          aria-label={project.title}
          inert={!open}
          className={`col-start-2 col-span-2 md:col-span-3 grid overflow-hidden transition-[grid-template-rows,margin-top,visibility] duration-300 ease-out motion-reduce:transition-none ${
            open
              ? "grid-rows-[1fr] mt-[22px] visible"
              : "grid-rows-[0fr] mt-0 invisible"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              className={`grid grid-cols-1 gap-x-10 gap-y-6 pb-2 ${
                project.image && !imageFailed
                  ? "md:grid-cols-[1.2fr_1fr]"
                  : "md:grid-cols-[2fr_1fr]"
              }`}
            >
              {project.image && !imageFailed && (
                <a
                  href={project.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-8/5 border border-rule overflow-hidden bg-paper self-start"
                >
                  {opened && (
                    <img
                      src={project.image}
                      alt={`${t.projects.imageAlt} ${project.title}`}
                      width={1440}
                      height={900}
                      loading="lazy"
                      onError={() => setImageFailed(true)}
                      decoding="async"
                      className="block h-full w-full object-cover object-top"
                    />
                  )}
                </a>
              )}

              <div className="flex flex-col gap-6 min-w-0">
                <div>
                  <p className="m-0 text-[15px] text-ink-2 max-w-[60ch] [overflow-wrap:anywhere]">
                    {project.description}
                  </p>
                  <div className="flex gap-5 font-mono text-xs tracking-widest uppercase mt-4">
                    {project.previewUrl && (
                      <a
                        href={project.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] inline-flex items-center gap-1 text-mute hover:text-accent transition-colors duration-200"
                      >
                        <ArrowUpRightIcon size={12} />
                        {t.projects.liveDemo}
                      </a>
                    )}
                    <a
                      href={project.gitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] inline-flex items-center gap-1 text-mute hover:text-accent transition-colors duration-200"
                    >
                      <ArrowUpRightIcon size={12} />
                      {t.projects.sourceCode}
                    </a>
                  </div>
                </div>

                {project.caseStudy && (
                  <div className="border-t border-rule pt-5">
                    <dl
                      aria-label={t.projects.caseStudy}
                      className="m-0 grid grid-cols-1 sm:grid-cols-[minmax(104px,max-content)_1fr] gap-x-6 gap-y-3 text-[14px] leading-relaxed"
                    >
                      {project.caseStudy.map((row) => (
                        <div key={row.label} className="contents">
                          <dt className="font-serif italic text-[18px] text-mute leading-snug">
                            {row.label}
                          </dt>
                          <dd className="m-0 text-ink-2 mb-2 sm:mb-0">
                            {row.text}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 content-start">
                  {project.technologies.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2 py-1 border border-rule-strong rounded-full text-ink"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
