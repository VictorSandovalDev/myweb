import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import { leerContenido } from "@/lib/content-store";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://victorsandoval.co"),
  title: "Victor Sandoval — IA, Automatización & Desarrollo",
  description:
    "Automatizo negocios con IA que sí genera resultados. Consultoría, automatización de procesos y desarrollo de software a medida.",
  keywords: [
    "inteligencia artificial",
    "automatización",
    "desarrollo de software",
    "consultoría IA",
    "agentes de IA",
    "Victor Sandoval",
  ],
  openGraph: {
    title: "Victor Sandoval — IA, Automatización & Desarrollo",
    description:
      "Automatizo negocios con IA que sí genera resultados. Consultoría, automatización y desarrollo a medida.",
    type: "website",
    locale: "es_CO",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contenido = await leerContenido();
  return (
    <html lang="es" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <LanguageProvider contenido={contenido}>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
