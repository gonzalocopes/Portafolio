import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gonzalo Copes | Backend / Full Stack Developer · AI Engineer",
  description: "Portfolio de Gonzalo Copes - Desarrollador Backend / Full Stack con +3 años de experiencia en TypeScript, Node.js, Python, Java, PHP, React y Next.js. Más de 100 scrapers, pipelines de datos a gran escala (1M+ documentos), AWS y Azure.",
  keywords: ["Gonzalo Copes", "Backend Developer", "Full Stack Developer", "Desarrollador Backend", "Frontend", "TypeScript", "Node.js", "Python", "React", "Next.js", "Web Scraping", "Data Engineering", "AWS", "Azure", "Buenos Aires"],
  openGraph: {
    title: "Gonzalo Copes | Backend / Full Stack Developer · AI Engineer",
    description: "TypeScript, Node.js, Python, React · 100+ scrapers y Data Engineering · AWS y Azure. Disponible para nuevas oportunidades.",
    url: "https://portafolio-gonzalo-copes.netlify.app",
    siteName: "Gonzalo Copes",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
