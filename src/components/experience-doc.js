import { ArrowUpRight } from "lucide-react";

export default function ExperienceDoc({ dict, heading }) {
  const list = dict?.list || [];
  const technologiesLabel =
    dict?.technologiesLabel || "Technologies used";

  return (
    <article>
      <h1 className="text-2xl font-bold text-text-primary">{heading}</h1>

      <div className="mt-6 space-y-8">
        {list.map((item, index) => (
          <section key={`${item.company}-${item.role}-${index}`}>
            <p className="text-xs text-text-muted">
              <span className="text-text-secondary">{item.period}</span>
              {item.location ? <> · {item.location}</> : null}
            </p>
            <h2 className="mt-1.5 text-base font-bold text-text-primary sm:text-lg">
              {item.role}{" "}
              <span className="font-normal text-primary">
                @ {item.company}
              </span>
            </h2>

            {item.description?.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary">
                {item.description.map((line, lineIndex) => (
                  <li key={lineIndex} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="select-none text-primary"
                    >
                      ▹
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {item.technologies?.length > 0 ? (
              <div
                className="mt-3 flex flex-wrap gap-1.5"
                aria-label={technologiesLabel}
              >
                {item.technologies.map((tech) => (
                  <code
                    key={tech}
                    className="rounded border border-line bg-code px-2 py-0.5 text-xs text-text-secondary"
                  >
                    {tech}
                  </code>
                ))}
              </div>
            ) : null}
          </section>
        ))}
      </div>

      <a
        href="/CV_Kevin_Sultana_Herman.pdf"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
      >
        {dict?.resumeLabel || "View Full Résumé"}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  );
}
