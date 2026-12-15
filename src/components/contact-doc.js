"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

export default function ContactDoc({ dict, heading, socialLinks }) {
  const [status, setStatus] = useState("idle");
  const info = dict?.contactInfo || {};
  const email = info.emailValue || "kevinpdg.ks@gmail.com";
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
        headers: { Accept: "application/json" },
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
    "w-full rounded-md border border-line-strong bg-code px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-primary focus:outline-none";

  return (
    <article className="max-w-2xl">
      <h1 className="text-2xl font-bold text-text-primary">{heading}</h1>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        {dict?.subtitle}
      </p>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a
          href={emailHref}
          className="inline-flex items-center gap-2 text-primary hover:underline"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {email}
        </a>
        <span className="inline-flex items-center gap-2 text-text-muted">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {info.locationValue}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-lg border border-line-strong bg-code p-4 sm:p-5"
      >
        {status === "success" ? (
          <div
            className="flex flex-col items-center py-8 text-center"
            role="status"
          >
            <CheckCircle2
              className="h-10 w-10 text-primary"
              aria-hidden="true"
            />
            <h2 className="mt-3 text-lg font-bold text-text-primary">
              {dict?.successTitle}
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              {dict?.successMessage}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs text-text-muted"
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
                  className="mb-1.5 block text-xs text-text-muted"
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
                className="mb-1.5 block text-xs text-text-muted"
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
              <p className="text-sm text-primary" role="alert">
                {dict?.errorMessage}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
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
    </article>
  );
}
