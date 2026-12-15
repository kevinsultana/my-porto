"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import SectionHeading from "./section-heading";

const certificates = [
  { id: 7, alt: "Hacktiv8", img: "/certificate/Hacktiv8.png" },
  { id: 6, alt: "Udemy React Native", img: "/certificate/UdemyRN.png" },
  { id: 5, alt: "Hour of Code", img: "/certificate/HourOfCode.png" },
  { id: 1, alt: "HackerRank CSS", img: "/certificate/hackerRankCSS.png" },
  {
    id: 3,
    alt: "HackerRank Problem Solving",
    img: "/certificate/HackerRankPS.png",
  },
  { id: 4, alt: "HackerRank React", img: "/certificate/HackerRankReact.png" },
];

export default function CertificatesSection({ dict, label }) {
  const [selected, setSelected] = useState(null);
  const closeLabel = dict?.closeLabel || "Close";

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <section
      id="certificates"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label={label}
    >
      <SectionHeading title={label} />

      {dict?.subtitle ? (
        <p className="mb-8 max-w-xl leading-relaxed">{dict.subtitle}</p>
      ) : null}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {certificates.map((cert) => (
          <li key={cert.id}>
            <button
              type="button"
              onClick={() => setSelected(cert)}
              aria-label={`${cert.alt} — ${label}`}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-4/3 w-full overflow-hidden rounded-md border-2 border-heading/10 bg-card transition-colors duration-300 group-hover:border-heading/30">
                <Image
                  src={cert.img}
                  alt={cert.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 300px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-2 block text-xs font-medium text-muted transition-colors group-hover:text-heading">
                {cert.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={closeLabel}
            onClick={() => setSelected(null)}
            className="absolute inset-0 h-full w-full cursor-default bg-page/90 backdrop-blur-sm"
          />

          <div className="relative z-10 max-w-full">
            <button
              type="button"
              autoFocus
              onClick={() => setSelected(null)}
              aria-label={closeLabel}
              className="absolute -right-3 -top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-page text-body shadow-lg transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <Image
              src={selected.img}
              alt={selected.alt}
              width={1200}
              height={900}
              sizes="90vw"
              className="h-auto max-h-[80vh] w-auto max-w-full rounded-md border border-line/70 object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm text-muted">
              {selected.alt}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
