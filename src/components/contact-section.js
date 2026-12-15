"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import SectionHeading from "./section-heading";

export default function ContactSection({ dict, label, socialLinks }) {
  const [status, setStatus] = useState("idle");
  const contactInfo = dict?.contactInfo || {};
  const email = contactInfo.emailValue || "kevinpdg.ks@gmail.com";
  const emailHref = socialLinks?.email || `mailto:${email}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xzdwngra", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        window.setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClassName =
    "w-full rounded-md border border-line/70 bg-page/50 px-3.5 py-2.5 text-sm text-heading placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

  return (
    <section
      id="contact"
      className="mb-16 scroll-mt-16 text-center md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label={label}
    >
      <SectionHeading title={label} />

      <p className="text-sm font-medium tracking-wide text-accent">
        {dict?.eyebrow || "What's next?"}
      </p>
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-5xl">
        {dict?.heading || "Get in touch"}
      </h2>
      <p className="mx-auto mt-4 max-w-md leading-relaxed">
        {dict?.subtitle}
      </p>

      <div className="mt-8 flex justify-center">
        <a
          href={"https://wa.me/6285718159757"}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-accent px-6 py-3 text-sm font-medium text-accent transition-colors hover:bg-chip"
        >
          {dict?.cta || "Say hello"}
        </a>
      </div>

      <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
        <a
          href={emailHref}
          className="inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {email}
        </a>
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {contactInfo.locationValue}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-10 max-w-xl rounded-lg border border-line/60 bg-card-hover p-5 text-left sm:p-6"
      >
        {status === "success" ? (
          <div className="flex flex-col items-center py-6 text-center" role="status">
            <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-semibold text-heading">
              {dict?.successTitle}
            </h3>
            <p className="mt-1 text-sm">{dict?.successMessage}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
                >
                  {dict?.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={dict?.namePlaceholder}
                  disabled={status === "loading"}
                  className={inputClassName}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
                >
                  {dict?.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder={dict?.emailPlaceholder}
                  disabled={status === "loading"}
                  className={inputClassName}
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
              >
                {dict?.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder={dict?.messagePlaceholder}
                disabled={status === "loading"}
                className={`${inputClassName} resize-none`}
                required
              />
            </div>

            {status === "error" ? (
              <p className="text-sm font-medium text-red-400" role="alert">
                {dict?.errorMessage}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  {dict?.loading || "Sending..."}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {dict?.send}
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
