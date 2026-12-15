"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Globe, Mail, MapPin, Terminal } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";

const buttonClassName =
  "flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong bg-canvas text-text-primary transition-[color,background-color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-primary hover:text-black";

export default function ProfileCard({ locale, dict, socialLinks = {} }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const emailAddress = (socialLinks.email || "").replace(/^mailto:/, "");
  const profile = dict.profile || {};

  const socials = [
    { href: socialLinks.github, label: "GitHub", Icon: FaGithub },
    { href: socialLinks.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
    { href: socialLinks.instagram, label: "Instagram", Icon: FaInstagram },
    { href: socialLinks.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
  ].filter((social) => social.href);

  const handleCopyEmail = async () => {
    if (!emailAddress) return;

    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleLanguageToggle = () => {
    const nextLocale = locale === "id" ? "en" : "id";
    router.push(`/${nextLocale}`);
  };

  const languageLabel =
    locale === "id" ? "Ganti ke bahasa Inggris" : "Switch to Indonesian";

  return (
    <aside className="flex w-full flex-col justify-between border-b border-line-strong p-6 md:w-2/5 md:overflow-y-auto md:border-b-0 md:border-r">
      <div>
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
          <Image
            src="/images/Hero2.png"
            alt={dict.meta.name}
            width={96}
            height={96}
            priority
            sizes="96px"
            className="h-20 w-20 shrink-0 rounded-xl border-2 border-primary bg-surface object-cover md:h-24 md:w-24"
          />

          <div>
            <h1 className="mb-1 text-xl font-extrabold text-text-primary md:text-2xl">
              {dict.meta.name}
            </h1>
            <p className="mb-2 text-sm text-primary">{dict.meta.role}</p>
            <p className="flex items-center justify-center gap-2 text-sm text-text-muted sm:justify-start">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {dict.meta.location}
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-prose text-sm leading-relaxed text-text-muted">
          {dict.about.bio}
        </p>

        <div className="mt-6 rounded-lg border border-line-strong bg-canvas p-4 text-xs">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>$ {profile.terminalCommand || "npx kevinsultana"}</span>
          </div>
          <div className="space-y-1 text-text-muted">
            {(profile.terminalLines || []).map((line, index) => (
              <p key={line} className={index === 0 ? "text-text-secondary" : ""}>
                {line}
              </p>
            ))}
            <p aria-hidden="true">
              <span className="cursor-blink inline-block h-3.5 w-2 translate-y-0.5 bg-primary" />
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className={buttonClassName}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={profile.copyEmailLabel || "Copy email address"}
            title={profile.copyEmailLabel || "Copy email address"}
            className={buttonClassName}
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleLanguageToggle}
          aria-label={languageLabel}
          title={languageLabel}
          className="flex h-11 items-center gap-1.5 rounded-lg border border-line-strong bg-canvas px-3 text-xs text-text-primary transition-[color,background-color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-primary hover:text-black"
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span className="font-bold uppercase">{locale}</span>
        </button>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-md bg-primary px-4 py-2.5 text-xs text-black transition-opacity duration-200 ${copied ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
      >
        {profile.emailCopied || "Email copied to clipboard!"}
      </div>
    </aside>
  );
}
