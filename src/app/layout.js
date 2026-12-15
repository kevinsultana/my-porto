import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Kevin Sultana Herman | Software Engineer & Full-stack Developer",
    template: "%s | Kevin Sultana Herman",
  },
  description:
    "Portfolio of Kevin Sultana Herman, a software engineer, full-stack developer, and DevOps enthusiast building modern web experiences and resilient infrastructure.",
  keywords: [
    "Kevin Sultana Herman",
    "Software Engineer",
    "Full-stack Developer",
    "DevOps Enthusiast",
    "Next.js",
    "React",
    "Linux",
    "Proxmox",
    "Self-hosting",
  ],
  authors: [{ name: "Kevin Sultana Herman" }],
  creator: "Kevin Sultana Herman",
  publisher: "Kevin Sultana Herman",
  openGraph: {
    title: "Kevin Sultana Herman | Software Engineer & Full-stack Developer",
    description:
      "Explore Kevin Sultana Herman's portfolio, featured projects, and approach to full-stack development, infrastructure, and self-hosted systems.",
    type: "website",
    siteName: "Kevin Sultana Herman Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Kevin Sultana Herman | Software Engineer & Full-stack Developer",
    description:
      "Portfolio of Kevin Sultana Herman, a full-stack developer focused on Next.js, React, and DevOps.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-page font-sans text-body antialiased selection:bg-accent selection:text-on-accent">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
