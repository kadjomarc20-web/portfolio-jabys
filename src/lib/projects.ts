export type Project = {
  id: string;
  number: string;
  title: string;
  year: number;
  location: string;
  typology: string;
  scale: string;
  tools: string[];
  summary: string;
  intention: string;
  /** Image d’aperçu, ex. "/images/projets/projet-01/couverture.jpg" */
  cover?: string;
  /** Dossier PDF complet, ex. "/pdf/projet-01.pdf" */
  pdfUrl?: string;
  layout: "image-left" | "image-right" | "full-width";
};

// À COMPLÉTER avec Samuel : surface, lieu exact, plans, rendus, photos.
// Les champs non connus restent à "À préciser" plutôt que d’être inventés.
export const projects: Project[] = [
  {
    id: "plans-batim-concept",
    number: "01",
    title: "Plans architecturaux",
    year: 2026,
    location: "Batim Concept",
    typology: "Conception / dessin",
    scale: "À préciser",
    tools: ["Revit", "AutoCAD"],
    summary:
      "Élaboration de plans architecturaux en tant que concepteur – dessinateur.",
    intention:
      "Mission d’août à novembre 2026 : conception et dessin des plans, puis suivi de chantier. Plans, coupes et rendus à ajouter.",
    layout: "image-left",
  },
  {
    id: "chantier-bkd",
    number: "02",
    title: "Suivi de chantier",
    year: 2026,
    location: "BKD Construction",
    typology: "Chantier · finitions",
    scale: "À préciser",
    tools: ["AutoCAD"],
    summary:
      "Stage de trois mois en suivi de chantier et de finitions.",
    intention:
      "Stage d’avril à juillet 2026 chez BKD Construction et Rénovation. Photos de chantier et comptes rendus à ajouter.",
    layout: "image-right",
  },
  {
    id: "projet-etudes",
    number: "03",
    title: "Projet d’études",
    year: 2025,
    location: "HEGES",
    typology: "Bâtiment",
    scale: "À préciser",
    tools: ["Revit", "Twinmotion", "D5 Render"],
    summary:
      "Projet réalisé pendant la Licence Pro Génie Civil option Bâtiment.",
    intention:
      "Maquette Revit, plans et rendus Twinmotion / D5 à ajouter.",
    layout: "full-width",
  },
];
