import SectionHeading from "./section-heading";

export default function SkillsSection({ dict, label }) {
  const groups = dict?.groups || [];

  return (
    <section
      id="skills"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label={label}
    >
      <SectionHeading title={label} />

      {dict?.subtitle ? (
        <p className="mb-8 max-w-xl leading-relaxed">{dict.subtitle}</p>
      ) : null}

      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        {groups.map((group) => (
          <div
            key={group.title}
            className="border-t border-line/50 pt-4"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">
              {group.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.items?.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-chip px-3 py-1 text-xs font-medium leading-5 text-chip-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
