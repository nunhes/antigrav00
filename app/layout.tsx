import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";

/*
  LAYOUT PRINCIPAL (ROOT LAYOUT)
  ------------------------------
  Este arquivo envolve TODAS as páxinas da nosa aplicación.
  Cando navegas de "/log" a "/profile", este layout mantense.
  É o lugar perfecto para poñer cousas fixas como a Barra de Navegación.

  TECNOLOXÍAS:
  - Fontes de Google: Usamos 'Outfit' para darlle un toque moderno.
  - Metadatos: Información para buscadores (SEO) e para a pestana do navegador.
*/

// Cargamos a fonte "Outfit" (asegúrate de que teñas internet no servidor de compilación)
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

// Metadatos da aplicación (Título da pestana, Descrición)
export const metadata: Metadata = {
  title: "Fitness & Goals Tracker",
  description: "Segue o teu progreso de forma intelixente",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /*
    ESTRUTURA:
    1. <html> e <body>: Son obrigatorios en Next.js App Router.
    2. className: Aplicamos a fonte e o cor de fondo base.
    3. <Navigation>: O noso menú (Barra lateral en PC, Menú inferior en Móbil).
    4. <main>: O contido variable (o que cambia cando cambias de páxina).
  */
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased bg-background text-foreground`}
      >
        {/* Contedor flexible para o layout responsivo */}
        <div className="md:pl-64 min-h-screen pb-20 md:pb-0">
          {/* O Menú de Navegación (está en components/layout/Navigation.tsx) */}
          <Navigation />

          {/* O contido principal (a páxina actual: Dashboard, Log, Profile...) */}
          <main className="p-4 md:p-8 max-w-5xl mx-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
