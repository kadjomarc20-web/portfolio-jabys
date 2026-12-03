import type { Metadata, Viewport } from "next";
import { Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/context/ThemeContext";

// Poppins pour les titres et le texte ; la mono reste pour les petites étiquettes
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-poppins-src",
  display: "swap",
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-src",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Samuel Yapo — Dessinateur / Concepteur Bâtiment",
    template: "%s — Samuel Yapo",
  },
  description:
    "Portfolio de Samuel Yapo, étudiant en Génie Civil option Bâtiment à Abidjan : plans Revit et AutoCAD, rendus Twinmotion / D5 et suivi de chantier.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F3F1EC",
};
// Exécuté dans <head>, avant le premier affichage : applique le thème
// sombre mémorisé sans flash de la page en clair.
const themeScript = `
  try {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${poppins.variable} ${monoFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-[#F3F1EC] font-sans text-[#1F1D1A] antialiased dark:bg-[#221f1d] dark:text-[#F3F1EC]">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}