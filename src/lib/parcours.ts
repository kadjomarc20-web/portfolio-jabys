// Données tirées du CV de Samuel (public/pdf/cv-samuel-yapo.pdf).
// Ordre chronologique : le parcours « se construit » de bas en haut de la page.

export type Etape = {
  id: string;
  kind: "formation" | "experience";
  period: string;
  title: string;
  place: string;
  details?: string[];
};

export const parcours: Etape[] = [
  {
    id: "bac",
    kind: "formation",
    period: "2021 — 2022",
    title: "Baccalauréat Série C",
    place: "Lycée moderne de Port-Bouët",
  },
  {
    id: "bts",
    kind: "formation",
    period: "2024 — 2025",
    title: "BTS en Génie Civil, option Bâtiment",
    place: "HEGES, Groupe Descartes · Marcory",
  },
  {
    id: "licence",
    kind: "formation",
    period: "2024 — 2025",
    title: "Licence Professionnelle en Génie Civil, option Bâtiment",
    place: "HEGES, Groupe Descartes · Marcory",
  },
  {
    id: "bkd",
    kind: "experience",
    period: "Avr. — Juil. 2026 · 3 mois",
    title: "Stagiaire en suivi de chantier",
    place: "BKD Construction et Rénovation",
    details: [
      "Participation à l’exécution des travaux et aux étapes de réalisation des ouvrages",
      "Suivi et contrôle de l’avancement des travaux",
      "Application des règles de sécurité et des techniques de construction",
    ],
  },
  {
    id: "batim",
    kind: "experience",
    period: "Août — Nov. 2026",
    title: "Concepteur – Dessinateur / Suivi de chantier",
    place: "Batim Concept",
    details: [
      "Conception architecturale et réalisation de plans techniques",
      "Élaboration et modification des dessins au fil des évolutions du projet",
      "Suivi du chantier et contrôle des travaux de finition",
      "Vérification de la conformité des travaux par rapport aux plans",
    ],
  },
];

export const competences = [
  { group: "Dessin & BIM", items: ["Revit", "AutoCAD"] },
  { group: "Rendu & 3D", items: ["Twinmotion", "D5 Render", "IA"] },
  { group: "Bureautique", items: ["Word", "PowerPoint", "Excel"] },
];

export const langues = [
  { name: "Français", level: "Natif" },
  { name: "Anglais", level: "B1" },
  { name: "Espagnol", level: "Débutant" },
];
