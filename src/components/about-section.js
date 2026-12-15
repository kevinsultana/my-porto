import SectionHeading from "./section-heading";

export default function AboutSection({ dict, label }) {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label={label}
    >
      <SectionHeading title={label} />
      <div className="space-y-4 leading-relaxed">
        <p>{dict.bio}</p>
        {dict.current ? <p>{dict.current}</p> : null}
      </div>
    </section>
  );
}
