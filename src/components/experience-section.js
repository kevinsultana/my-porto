import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./section-heading";

export default function ExperienceSection({ dict, label }) {
  const experienceList = dict?.list || [];
  const technologiesLabel =
    dict?.technologiesLabel || "Technologies used";

  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label={label}
    >
      <SectionHeading title={label} />

      <div>
        <ol className="group/list">
          {experienceList.map((item, index) => (
            <li key={`${item.company}-${item.role}-${index}`} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
                <div
                  aria-hidden="true"
                  className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card-hover lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
                />

                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted sm:col-span-2">
                  {item.period}
                  {item.location ? (
                    <p className="mt-1 font-normal normal-case tracking-normal">
                      {item.location}
                    </p>
                  ) : null}
                </header>

                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-heading">
                    <span className="inline-flex flex-wrap items-baseline text-base font-medium leading-tight">
                      {item.role}
                      <span className="ml-1.5 text-body">
                        · {item.company}
                      </span>
                    </span>
                  </h3>

                  {item.description?.length > 0 ? (
                    <ul className="mt-2 space-y-2 text-sm leading-normal">
                      {item.description.map((line, lineIndex) => (
                        <li key={lineIndex} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.technologies?.length > 0 ? (
                    <ul
                      className="mt-3 flex flex-wrap gap-1.5"
                      aria-label={technologiesLabel}
                    >
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="flex items-center rounded-full bg-chip px-3 py-1 text-xs font-medium leading-5 text-chip-text"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <a
          href="/CV_Kevin_Sultana_Herman.pdf"
          target="_blank"
          rel="noreferrer"
          className="group/link inline-flex items-baseline text-base font-medium leading-tight text-heading transition-colors hover:text-accent"
        >
          <span className="link-underline pb-px">
            {dict?.resumeLabel || "View Full Résumé"}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
          />
        </a>
      </div>
    </section>
  );
}
