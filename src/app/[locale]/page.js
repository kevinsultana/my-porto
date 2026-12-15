import { notFound } from "next/navigation";
import Sidebar from "@/components/sidebar";
import Spotlight from "@/components/spotlight";
import AboutSection from "@/components/about-section";
import ExperienceSection from "@/components/experience-section";
import ProjectsSection from "@/components/projects-section";
import SkillsSection from "@/components/skills-section";
import CertificatesSection from "@/components/certificates-section";
import ContactSection from "@/components/contact-section";
import { getDictionary } from "@/lib/dictionary";

const locales = ["id", "en"];

const socialLinks = {
  email: "mailto:kevinpdg.ks@gmail.com",
  whatsapp: "https://wa.me/6285718159757",
  linkedin: "https://www.linkedin.com/in/kevinsultanaherman/",
  github: "https://github.com/kevinsultana",
  instagram: "https://www.instagram.com/kevinsultana",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({ params }) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);

  return (
    <div className="group/spotlight relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
      <a
        href="#content"
        className="absolute left-0 top-0 z-50 block -translate-x-full rounded bg-accent px-4 py-3 text-sm font-bold uppercase tracking-widest text-on-accent focus-visible:translate-x-0"
      >
        {locale === "id" ? "Lewati ke konten" : "Skip to content"}
      </a>

      <Spotlight />

      <div className="lg:flex lg:justify-between lg:gap-4">
        <Sidebar locale={locale} dict={dict} socialLinks={socialLinks} />

        <main id="content" className="pt-16 lg:w-[52%] lg:py-24">
          <AboutSection dict={dict.about} label={dict.navbar.about} />
          <ExperienceSection
            dict={dict.experience}
            label={dict.navbar.experience}
          />
          <ProjectsSection
            dict={dict.projects}
            label={dict.navbar.projects}
          />
          <SkillsSection dict={dict.skills} label={dict.navbar.skills} />
          <CertificatesSection
            dict={dict.certificates}
            label={dict.navbar.certificates}
          />
          <ContactSection
            dict={dict.contact}
            label={dict.navbar.contact}
            socialLinks={socialLinks}
          />

          <footer className="max-w-md pb-16 text-sm text-muted sm:pb-0">
            <p>{dict.footer.note}</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
