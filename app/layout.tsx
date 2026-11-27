import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, Special_Elite } from "next/font/google";
import "./globals.css";

const title = Fraunces({ subsets: ["latin"], variable: "--font-title" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const typed = Special_Elite({ subsets: ["latin"], weight: "400", variable: "--font-type" });

export const metadata: Metadata = {
  title: "Kevin Rivera · Expediente profesional",
  description: "Portafolio de Kevin Orlando Rivera Hernández, estudiante de Criminología.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${title.variable} ${body.variable} ${typed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
