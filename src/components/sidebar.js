"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Globe, Mail } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
import ThemeToggle from "./theme-toggle";

const SECTION_IDS = [
  "about",
  "experience",
  "projects",
  "skills",
  "certificates",
  "contact",
];

export default function Sidebar({ locale, dict, socialLinks = {} }) {
  const [active, setActive] = useState("about");
  const router = useRouter();
  const labels = dict.navbar || {};

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = window.innerHeight * 0.35;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) current = id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const items = [
    { id: "about", label: labels.about || "About" },
    { id: "experience", label: labels.experience || "Experience" },
    { id: "projects", label: labels.projects || "Projects" },
    { id: "skills", label: labels.skills || "Skills" },
    { id: "certificates", label: labels.certificates || "Certificates" },
    { id: "contact", label: labels.contact || "Contact" },
  ];

  const socials = [
    { href: socialLinks.github, label: "GitHub", Icon: FaGithub },
    { href: socialLinks.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
    { href: socialLinks.instagram, label: "Instagram", Icon: FaInstagram },
    { href: socialLinks.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
    { href: socialLinks.email, label: "Email", Icon: Mail },
  ].filter((social) => social.href);

  const handleLanguageToggle = () => {
    const nextLocale = locale === "id" ? "en" : "id";
    router.push(`/${nextLocale}${window.location.hash}`);
  };

  const languageLabel =
    locale === "id"
      ? "Ganti ke bahasa Inggris"
      : "Switch to Indonesian";

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">
          <a href={`/${locale}#about`}>{dict.meta.name}</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-heading sm:text-xl">
          {dict.meta.role}
        </h2>
        <p className="mt-4 max-w-sm leading-normal">{dict.hero.tagline}</p>

        <nav
          aria-label={
            locale === "id" ? "Navigasi halaman" : "In-page navigation"
          }
          className="hidden lg:block"
        >
          <ul className="mt-16 w-max">
            {items.map((item, index) => {
              const isActive = active === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex items-center py-3"
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-4 h-px transition-all duration-200 motion-reduce:transition-none ${
                        isActive
                          ? "w-16 bg-heading"
                          : "w-8 bg-line group-hover:w-16 group-hover:bg-heading"
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                        isActive
                          ? "text-heading"
                          : "text-muted group-hover:text-heading"
                      }`}
                    >
                      <span className="mr-2 font-mono text-[10px] font-medium tracking-normal">
                        {String(index + 1).padStart(2, "0")}.
                      </span>
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <ul className="ml-1 flex items-center">
          {socials.map(({ href, label, Icon }) => {
            const isMail = href.startsWith("mailto:");

            return (
              <li key={label} className="mr-5">
                <a
                  href={href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noreferrer"}
                  aria-label={label}
                  title={label}
                  className="text-body transition-colors hover:text-accent"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLanguageToggle}
            aria-label={languageLabel}
            title={languageLabel}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line/70 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-body transition-colors hover:border-accent hover:text-accent"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {locale.toUpperCase()}
          </button>
          <ThemeToggle locale={locale} />
        </div>
      </div>
    </header>
  );
}
