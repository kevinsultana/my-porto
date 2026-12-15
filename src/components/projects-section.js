"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  KeyRound,
  X,
  Zap,
} from "lucide-react";
import SectionHeading from "./section-heading";

function BrowserMockFrame({ title, image, displayUrl, isMobile }) {
  return (
    <div className="overflow-hidden rounded-md border border-line/70 bg-card">
      <div className="flex h-8 items-center gap-2 border-b border-line/70 px-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal-400/70" />
        </div>
        <div className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded bg-page/70 px-2 py-0.5 text-[10px] text-muted">
          <span className="truncate">{displayUrl || "project.local"}</span>
        </div>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div
        className={`relative w-full ${
          isMobile ? "aspect-4/3 bg-page/40" : "aspect-video"
        }`}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 92vw, 640px"
          className={
            isMobile
              ? "object-contain p-3"
              : "object-cover object-left-top"
          }
        />
      </div>
    </div>
  );
}

function CredentialRow({ label, value, copied, onCopy, copyLabel, copiedLabel }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-md border border-line/60 bg-page/60 px-3 py-2">
      <div className="min-w-0">
        <span className="block text-[10px] font-semibold uppercase tracking-wide text-muted">
          {label}
        </span>
        <span className="block truncate font-mono text-xs font-medium text-heading">
          {value}
        </span>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? copiedLabel : copyLabel}
        title={copied ? copiedLabel : copyLabel}
        className="shrink-0 rounded-md p-1.5 text-muted transition-colors hover:bg-card hover:text-accent"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

function ProjectModal({ project, dict, onClose }) {
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const title = project.name || "";
  const category = project.category || "Project";
  const description = project.description || "";
  const impact = project.impact || "";
  const architecture = project.architecture || [];
  const technologies = project.technologies || [];
  const tags = project.tags || [];
  const demoCredentials = project.demoCredentials;

  const handleCopy = (value, field) => {
    if (!value || !navigator.clipboard) return;

    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedField(field);
        window.setTimeout(() => setCopiedField(null), 2000);
      })
      .catch(() => {});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={dict?.closeLabel || "Close"}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-page/80 backdrop-blur-sm"
      />

      <div className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line/70 bg-page p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              {category}
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-heading">
              {title}
            </h3>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label={dict?.closeLabel || "Close"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line/70 text-body transition-colors hover:border-accent hover:text-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <BrowserMockFrame
            title={title}
            image={project.image || "/images/itsm.png"}
            displayUrl={project.displayUrl}
            isMobile={Boolean(project.isMobile)}
          />
        </div>

        {impact ? (
          <div className="mt-5 rounded-md border border-line/60 bg-card-hover p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {dict?.challengeImpactLabel ||
                  "Technical Challenge & Impact"}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-heading/90">
              {impact}
            </p>
          </div>
        ) : null}

        {description ? (
          <p className="mt-5 text-sm leading-relaxed">{description}</p>
        ) : null}

        {architecture.length > 0 ? (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {dict?.architectureLabel || "Architecture"}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {architecture.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-chip px-3 py-1 text-xs font-medium leading-5 text-chip-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {demoCredentials ? (
          <div className="mt-5 rounded-md border border-line/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict?.demoAccountLabel || "Demo Account"}</span>
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {demoCredentials.email ? (
                <CredentialRow
                  label={
                    dict?.credentialEmailLabel || "Username / Email"
                  }
                  value={demoCredentials.email}
                  copied={copiedField === "email"}
                  onCopy={() =>
                    handleCopy(demoCredentials.email, "email")
                  }
                  copyLabel={dict?.copyLabel || "Copy"}
                  copiedLabel={dict?.copiedLabel || "Copied"}
                />
              ) : null}
              {demoCredentials.password ? (
                <CredentialRow
                  label={dict?.credentialPasswordLabel || "Password"}
                  value={demoCredentials.password}
                  copied={copiedField === "password"}
                  onCopy={() =>
                    handleCopy(demoCredentials.password, "password")
                  }
                  copyLabel={dict?.copyLabel || "Copy"}
                  copiedLabel={dict?.copiedLabel || "Copied"}
                />
              ) : null}
            </div>
          </div>
        ) : null}

        {tags.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line/60 px-3 py-1 text-xs font-medium leading-5 text-body"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {technologies.length > 0 ? (
          <p className="mt-4 text-xs text-muted">
            {technologies.join(" · ")}
          </p>
        ) : null}

        {project.liveDemoUrl || project.githubUrl ? (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-line/50 pt-5">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-chip"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {dict?.liveLabel || "Live Demo"}
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-heading transition-colors hover:border-accent hover:text-accent"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                {dict?.codeLabel || "Source Code"}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ProjectTitle({ project, onOpen }) {
  const title = project.name || "";
  const content = (
    <>
      <span className="link-underline pb-px">{title}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
      />
    </>
  );

  if (project.liveDemoUrl) {
    return (
      <a
        href={project.liveDemoUrl}
        target="_blank"
        rel="noreferrer"
        className="group/link inline-flex items-baseline text-base font-medium leading-tight text-heading transition-colors hover:text-accent"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group/link inline-flex items-baseline text-left text-base font-medium leading-tight text-heading transition-colors hover:text-accent"
    >
      {content}
    </button>
  );
}

export default function ProjectsSection({ dict, label }) {
  const [selected, setSelected] = useState(null);
  const projectList = dict?.projects || [];

  const featured = projectList
    .filter((project) => !project.isMobile)
    .slice(0, 4);
  const featuredNames = new Set(featured.map((project) => project.name));
  const others = projectList.filter(
    (project) => !featuredNames.has(project.name),
  );

  const detailsLabel = dict?.detailsLabel || "View Details";
  const liveLabel = dict?.liveLabel || "Live Demo";
  const codeLabel = dict?.codeLabel || "Source Code";

  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label={label}
    >
      <SectionHeading title={label} />

      {dict?.subtitle ? (
        <p className="mb-10 max-w-xl leading-relaxed">{dict.subtitle}</p>
      ) : null}

      <ol className="group/list">
        {featured.map((project) => {
          const title = project.name || "";
          const description = project.description || "";
          const technologies = project.technologies || [];

          return (
            <li key={project.name} className="mb-12">
              <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
                <div
                  aria-hidden="true"
                  className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card-hover lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
                />

                <div className="z-10 sm:order-1 sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`${detailsLabel}: ${title}`}
                    className="block w-full"
                  >
                    <span className="relative block aspect-video w-full overflow-hidden rounded border-2 border-heading/10 bg-card transition-colors duration-300 group-hover:border-heading/30 sm:translate-y-1">
                      <Image
                        src={project.image || "/images/itsm.png"}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 92vw, 200px"
                        className="object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </span>
                  </button>
                </div>

                <div className="z-10 sm:order-2 sm:col-span-6">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
                    {project.category}
                  </p>
                  <h3 className="font-medium leading-snug text-heading">
                    <ProjectTitle
                      project={project}
                      onOpen={() => setSelected(project)}
                    />
                  </h3>

                  {description ? (
                    <p className="mt-2 text-sm leading-normal">
                      {description}
                    </p>
                  ) : null}

                  {technologies.length > 0 ? (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {technologies.map((tech) => (
                        <li
                          key={tech}
                          className="flex items-center rounded-full bg-chip px-3 py-1 text-xs font-medium leading-5 text-chip-text"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1 text-heading transition-colors hover:text-accent"
                      >
                        <span className="link-underline pb-px">
                          {liveLabel}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1 text-heading transition-colors hover:text-accent"
                      >
                        <span className="link-underline pb-px">
                          {codeLabel}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="group/link inline-flex items-center gap-1 text-heading transition-colors hover:text-accent"
                    >
                      <span className="link-underline pb-px">
                        {detailsLabel}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {others.length > 0 ? (
        <div className="mt-16">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-heading">
            {dict?.otherTitle || "Other Projects"}
          </h3>

          <ul className="group/list grid grid-cols-1 gap-4 sm:grid-cols-2">
            {others.map((project) => {
              const title = project.name || "";
              const technologies = project.technologies || [];

              return (
                <li key={project.name} className="relative h-full">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`${detailsLabel}: ${title}`}
                    className="group relative z-10 flex h-full w-full flex-col rounded-md p-4 text-left transition-all lg:group-hover/list:opacity-50 lg:hover:opacity-100!"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1 z-0 hidden rounded-md transition motion-reduce:transition-none lg:block lg:group-hover:bg-card-hover lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]"
                    />
                    <span className="relative z-10 block aspect-video w-full overflow-hidden rounded border-2 border-heading/10 bg-card transition-colors duration-300 group-hover:border-heading/30">
                      <Image
                        src={project.image || "/images/itsm.png"}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 92vw, 300px"
                        className="object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="relative z-10 mt-3 block text-xs font-semibold uppercase tracking-wide text-muted">
                      {project.category}
                    </span>
                    <span className="relative z-10 mt-1 flex items-center gap-1 text-base font-medium leading-tight text-heading transition-colors group-hover:text-accent">
                      {title}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                    {project.description ? (
                      <span className="relative z-10 mt-1 line-clamp-3 block text-sm leading-normal">
                        {project.description}
                      </span>
                    ) : null}
                    {technologies.length > 0 ? (
                      <span className="relative z-10 mt-3 flex flex-wrap gap-1.5">
                        {technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-chip px-3 py-1 text-xs font-medium leading-5 text-chip-text"
                          >
                            {tech}
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {selected ? (
        <ProjectModal
          project={selected}
          dict={dict}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}
