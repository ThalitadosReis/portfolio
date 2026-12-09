import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { firstSentence, getLocalizedProjects } from "../../data/projectsData.js";
import { useLang } from "../../i18n/LangContext.jsx";

// Contents strip: the top three projects as a table of contents, set on the
// same hairlines and mono labels as the rest of the page. Nothing moves on its
// own. On hover the still preview goes from muted to full colour, the title
// turns terracotta and a line draws across the top of its column.
const TOP = 3;

export default function HeroIndex() {
  const { lang, t } = useLang();
  const projects = getLocalizedProjects(lang)
    .filter((p) => p.previewUrl && p.image)
    .slice(0, TOP);

  return (
    <div>
      <div className="flex items-baseline justify-between border-b border-rule pb-2.5 font-mono text-xs uppercase tracking-[0.14em] text-mute">
        <span>{t.projects.selected}</span>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-3 md:gap-x-10">
        {projects.map((p, i) => (
          <li
            key={p.title}
            className="relative border-b border-rule last:border-b-0 md:border-b-0"
          >
            {/* the project's colour draws in from the left */}
            <span
              aria-hidden="true"
              className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out [li:has(a:hover)>&]:scale-x-100 [li:has(a:focus-visible)>&]:scale-x-100 motion-reduce:transition-none"
            />
            <a
              href="#work"
              className="group grid grid-cols-[104px_1fr] items-start gap-x-4 py-4 md:grid-cols-[132px_1fr] 2xl:grid-cols-[160px_1fr]"
            >
              <span className="relative block aspect-16/10 overflow-hidden border border-rule bg-[#fbfaf6]">
                <img
                  src={p.thumb ?? p.image}
                  alt=""
                  width="1440"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="h-full w-full object-cover object-top grayscale-[0.55] transition-[filter] duration-300 ease-out group-hover:grayscale-0 group-focus-visible:grayscale-0 [@media(hover:none)]:grayscale-0 motion-reduce:transition-none"
                />
              </span>
              <span className="block min-w-0">
                <span className="block font-mono text-xs tracking-[0.14em] text-mute">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-serif text-[22px] leading-none underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color,color] duration-200 group-hover:text-accent group-hover:decoration-accent motion-reduce:transition-none">
                    {p.title}
                  </span>
                  <ArrowUpRightIcon
                    size={12}
                    className="shrink-0 md:max-xl:hidden text-mute transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none"
                  />
                </span>
                <span className="mt-2 block text-[12px] leading-normal text-ink-2 line-clamp-2 md:max-xl:hidden">
                  {firstSentence(p.description).replace(/\.$/, "")}
                </span>
                <span className="mt-2 flex whitespace-nowrap font-mono text-xs uppercase tracking-[0.12em] text-mute">
                  {p.technologies.slice(0, 2).map((tech, k) => (
                    <span
                      key={tech}
                      className={k === 1 ? "md:max-xl:hidden" : ""}
                    >
                      {k > 0 && <span className="px-1.5">·</span>}
                      {tech}
                    </span>
                  ))}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
