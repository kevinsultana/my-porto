"use client";

import { useState } from "react";
import AboutCode from "./about-code";
import ExperienceDoc from "./experience-doc";
import ProjectsDoc from "./projects-doc";
import CertificatesDoc from "./certificates-doc";
import ContactDoc from "./contact-doc";

const TABS = [
  { id: "about", file: "about.ts", kind: "ts" },
  { id: "experience", file: "experience.md", kind: "md" },
  { id: "projects", file: "projects.md", kind: "md" },
  { id: "certificates", file: "certificates.md", kind: "md" },
  { id: "contact", file: "contact.md", kind: "md" },
];

function FileBadge({ kind }) {
  return (
    <span
      aria-hidden="true"
      className={`rounded-sm px-1 py-px text-[9px] font-bold leading-none ${
        kind === "ts"
          ? "bg-[#3178c6] text-white"
          : "bg-line text-text-primary"
      }`}
    >
      {kind === "ts" ? "TS" : "MD"}
    </span>
  );
}

export default function Workspace({ dict, socialLinks }) {
  const [active, setActive] = useState("about");
  const activeIndex = TABS.findIndex((tab) => tab.id === active);

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next =
      TABS[(activeIndex + direction + TABS.length) % TABS.length];

    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div className="w-full p-0 md:w-3/5">
      <div className="flex h-[80vh] min-h-full flex-col sm:h-[85vh] md:h-[90vh]">
        <div
          role="tablist"
          aria-label="Portfolio files"
          onKeyDown={handleKeyDown}
          className="sticky top-0 z-10 flex w-full justify-around overflow-x-auto border-b border-line-strong bg-canvas"
        >
          {TABS.map((tab) => {
            const selected = active === tab.id;

            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border-b-2 border-r border-r-line-strong px-2.5 py-2 text-[11px] transition-colors duration-150 sm:px-3 sm:text-xs md:gap-2 md:px-4 ${
                  selected
                    ? "border-b-primary text-primary"
                    : "border-b-transparent text-text-primary hover:text-primary"
                }`}
              >
                <FileBadge kind={tab.kind} />
                <span>{tab.file}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="h-full flex-grow overflow-y-auto bg-canvas p-4 sm:p-6"
        >
          {active === "about" ? (
            <AboutCode dict={dict} socialLinks={socialLinks} />
          ) : null}

          {active === "experience" ? (
            <ExperienceDoc
              dict={dict.experience}
              heading={dict.navbar.experience}
            />
          ) : null}

          {active === "projects" ? (
            <ProjectsDoc
              dict={dict.projects}
              heading={dict.navbar.projects}
            />
          ) : null}

          {active === "certificates" ? (
            <CertificatesDoc
              dict={dict.certificates}
              heading={dict.navbar.certificates}
            />
          ) : null}

          {active === "contact" ? (
            <ContactDoc
              dict={dict.contact}
              heading={dict.navbar.contact}
              socialLinks={socialLinks}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
