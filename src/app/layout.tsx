import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Header from "@/components/layout/Header";
import { LanguageProvider } from "@/context/LanguageContext";
import Footer from "@/components/layout/Footer";
import { personalInfo } from "@/data/personal";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${personalInfo.pt.name} — ${personalInfo.pt.title}`,
    template: `%s | ${personalInfo.pt.name}`,
  },
  description: personalInfo.pt.bio,
  keywords: [
    "desenvolvedor Python",
    "Python developer",
    "automação de processos",
    "back-end",
    "dados",
    "portfólio",
    personalInfo.pt.name,
  ],
  authors: [{ name: personalInfo.pt.name }],
  creator: personalInfo.pt.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: `${personalInfo.pt.name} — Portfólio`,
    title: `${personalInfo.pt.name} — ${personalInfo.pt.title}`,
    description: personalInfo.pt.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.pt.name} — ${personalInfo.pt.title}`,
    description: personalInfo.pt.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.pt.name,
    jobTitle: personalInfo.pt.title,
    description: personalInfo.pt.bio,
    url: SITE_URL,
    email: personalInfo.pt.email,
    sameAs: personalInfo.pt.socialLinks
      .filter((l) => l.icon !== "Mail")
      .map((l) => l.url),
  };

  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
