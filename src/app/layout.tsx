import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://3touch-tribe.com"),
  title: { default: "3TOUCH TRIBE", template: "%s | 3TOUCH TRIBE" },
  description:
    "La primera plataforma digital del volleyball en español. Academia, comunidad, podcast y eventos live.",
  keywords: ["volleyball", "voleibol", "formación", "comunidad", "3touch tribe"],
  openGraph: {
    siteName: "3TOUCH TRIBE",
    locale: "es_ES",
    type: "website",
    url: "https://3touch-tribe.com",
    title: "3TOUCH TRIBE — La plataforma del volleyball en español",
    description:
      "Formación, comunidad y experiencias live para jugadores, entrenadores y profesionales del volleyball.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "3Touch Tribe" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "3TOUCH TRIBE",
    description: "La plataforma del volleyball en español.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${bebasNeue.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-body transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
