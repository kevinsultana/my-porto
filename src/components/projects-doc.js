"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  KeyRound,
} from "lucide-react";

export default function ProjectsDoc({ dict, heading }) {
  const projects = dict?.projects || [];
  const [copiedField, setCopiedField] = useState(null);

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
    <article>
      <h1 className="text-2xl font-bold text-text-primary">{heading}</h1>
      {dict?.subtitle ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">
          {dict.subtitle}
        </p>
      ) : null}

      <div className="mt-8 space-y-10">
        {projects.map((project) => {
          const credentials = [
            project.demoCredentials?.email
              ? {
                  field: "email",
                  label: dict?.credentialEmailLabel || "Username / Email",
                  value: project.demoCredentials.email,
                }
              : null,
            project.demoCredentials?.password
              ? {
                  field: "password",
                  label: dict?.credentialPasswordLabel || "Password",
                  value: project.demoCredentials.password,
                }
              : null,
          ].filter(Boolean);

          return (
            <section
              key={project.name}
              className="border-t border-line/60 pt-8 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-base font-bold text-text-primary sm:text-lg">
                  {project.name}
                </h2>
                <span className="text-xs text-text-muted">
                  {project.category}
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-[180px_1fr]">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-line-strong bg-code sm:w-[180px]">
                  <Image
                    src={project.image || "/images/itsm.png"}
                    alt={project.name}
                    fill
                    sizes="(max-width: 640px) 90vw, 180px"
                    className={
                      project.isMobile
                        ? "object-contain p-2"
                        : "object-cover object-left-top"
                    }
                  />
                </div>

                <div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  {project.impact ? (
                    <blockquote className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed text-text-muted">
                      <span className="text-primary">
                        {dict?.challengeImpactLabel ||
                          "Technical Challenge & Impact"}
                        :{" "}
                      </span>
                      {project.impact}
                    </blockquote>
                  ) : null}

                  {project.architecture?.length > 0 ? (
                    <div className="mt-3">
                      <span className="text-xs text-text-muted">
                        {dict?.architectureLabel || "Architecture"}:
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.architecture.map((item) => (
                          <code
                            key={item}
                            className="rounded border border-line bg-code px-2 py-0.5 text-xs text-text-secondary"
                          >
                            {item}
                          </code>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {credentials.length > 0 ? (
                    <div className="mt-3 rounded-lg border border-line-strong bg-canvas p-3">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                        <KeyRound
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {dict?.demoAccountLabel || "Demo Account"}
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {credentials.map((cred) => (
                          <div
                            key={cred.field}
                            className="flex items-center justify-between gap-2 rounded border border-line bg-code px-2.5 py-1.5"
                          >
                            <div className="min-w-0">
                              <span className="block text-[10px] text-text-muted">
                                {cred.label}
                              </span>
                              <span className="block select-all truncate text-xs text-text-secondary">
                                {cred.value}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(cred.value, cred.field)
                              }
                              aria-label={
                                copiedField === cred.field
                                  ? dict?.copiedLabel || "Copied"
                                  : dict?.copyLabel || "Copy"
                              }
                              title={
                                copiedField === cred.field
                                  ? dict?.copiedLabel || "Copied"
                                  : dict?.copyLabel || "Copy"
                              }
                              className="shrink-0 rounded p-1 text-text-muted transition-colors hover:bg-line/40 hover:text-primary"
                            >
                              {copiedField === cred.field ? (
                                <Check
                                  className="h-3.5 w-3.5 text-primary"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Copy
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-2 py-0.5 text-[11px] text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      {dict?.liveLabel || "Live Demo"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      {dict?.codeLabel || "Source Code"}
                    </a>
                  ) : null}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </article>
  );
}
