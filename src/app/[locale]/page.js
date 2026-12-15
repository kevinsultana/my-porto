import { notFound } from "next/navigation";
import ProfileCard from "@/components/profile-card";
import Workspace from "@/components/workspace";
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
    <main className="min-h-screen bg-canvas px-4 py-6 font-mono text-text-primary sm:px-6 md:flex md:h-dvh md:flex-col md:overflow-hidden md:py-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col md:min-h-0 md:flex-1">
        <div className="relative mb-6 flex w-full flex-col overflow-hidden rounded-2xl border border-line-strong bg-canvas shadow-2xl md:mb-3 md:min-h-0 md:flex-1 md:flex-row">
          <ProfileCard locale={locale} dict={dict} socialLinks={socialLinks} />
          <Workspace dict={dict} socialLinks={socialLinks} />
        </div>

        <p className="pb-4 text-center text-xs text-text-muted md:shrink-0 md:pb-0">
          {dict.footer.note}
        </p>
      </div>
    </main>
  );
}
