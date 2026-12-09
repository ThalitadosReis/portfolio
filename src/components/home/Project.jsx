import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { useLang } from "../../i18n/LangContext.jsx";
import { getLocalizedProjects } from "../../data/projectsData.js";
import { siteData } from "../../data/siteData.js";
import ProjectDrawer from "../ui/ProjectDrawer.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

export default function Project() {
  const { t, lang } = useLang();
  const projects = getLocalizedProjects(lang);

  return (
    <section id="work" className="px-6 sm:px-14 py-16 sm:py-20">
      <SectionHeading
        label={`01 / ${t.projects.eyebrow}`}
        title={t.projects.title}
        aside={
          <a
            href={siteData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] inline-flex items-center gap-1 hover:text-accent transition-colors duration-200"
          >
            {t.projects.moreOnGithub} <ArrowUpRightIcon size={10} />
          </a>
        }
      />

      {/* the heading block already has its rule above: no second line over the first row */}
      <div className="border-b border-rule [&>:first-child>div]:border-t-0">
        {projects.map((p, i) => (
          <ProjectDrawer
            key={p.title}
            project={p}
            num={String(i + 1).padStart(2, "0")}
            defaultOpen={i === 0}
          />
        ))}
      </div>
    </section>
  );
}
