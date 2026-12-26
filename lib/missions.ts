import type { ProductId } from "./products";

export type SectorId = "entrepot" | "industrie" | "hopital" | "site-industriel";
export type MissionId = "transport" | "inspection" | "inventaire" | "assistance" | "surveillance";

export type Sector = {
  id: SectorId;
  label: string;
  shortLabel: string;
  description: string;
  allowedMissions: MissionId[];
  points: { x: number; y: number }[];
  obstacle: { x: number; y: number; width: number; height: number; label: string };
};

export type Mission = {
  id: MissionId;
  label: string;
  description: string;
  robots: ProductId[];
  action: string;
};

export const missionSteps = [
  { title: "Réception de la consigne", short: "Consigne", description: "La mission et ses limites sont enregistrées." },
  { title: "Perception de l’environnement", short: "Perception", description: "La caméra RGB alimente le socle de navigation." },
  { title: "Planification", short: "Planification", description: "Le concept propose trajectoires et zones de sécurité." },
  { title: "Exécution coordonnée", short: "Exécution", description: "Les robots simulés suivent leur mission supervisée." },
  { title: "Rapport et validation humaine", short: "Rapport", description: "Un humain vérifie le rapport avant toute clôture." },
] as const;

export const sectors: Sector[] = [
  {
    id: "entrepot",
    label: "Entrepôt logistique",
    shortLabel: "Entrepôt",
    description: "Flux de colis, allées partagées et quais d’expédition.",
    allowedMissions: ["transport", "inventaire", "assistance"],
    points: [
      { x: 70, y: 270 },
      { x: 150, y: 270 },
      { x: 230, y: 180 },
      { x: 350, y: 180 },
      { x: 480, y: 95 },
    ],
    obstacle: { x: 275, y: 235, width: 90, height: 55, label: "Chariot" },
  },
  {
    id: "industrie",
    label: "Usine / industrie",
    shortLabel: "Industrie",
    description: "Lignes de production, postes opérateurs et zones techniques.",
    allowedMissions: ["transport", "inspection", "assistance", "surveillance"],
    points: [
      { x: 65, y: 100 },
      { x: 160, y: 100 },
      { x: 220, y: 225 },
      { x: 365, y: 225 },
      { x: 485, y: 120 },
    ],
    obstacle: { x: 270, y: 65, width: 85, height: 70, label: "Machine" },
  },
  {
    id: "hopital",
    label: "Hôpital",
    shortLabel: "Hôpital",
    description: "Circulations sensibles, livraisons internes et assistance.",
    allowedMissions: ["transport", "assistance"],
    points: [
      { x: 70, y: 250 },
      { x: 170, y: 250 },
      { x: 170, y: 130 },
      { x: 340, y: 130 },
      { x: 480, y: 130 },
    ],
    obstacle: { x: 275, y: 205, width: 105, height: 60, label: "Zone sensible" },
  },
  {
    id: "site-industriel",
    label: "Site industriel étendu",
    shortLabel: "Site industriel",
    description: "Parc extérieur, ouvrages en hauteur et périmètres à inspecter.",
    allowedMissions: ["transport", "inspection", "inventaire", "surveillance"],
    points: [
      { x: 65, y: 260 },
      { x: 145, y: 190 },
      { x: 260, y: 245 },
      { x: 365, y: 105 },
      { x: 490, y: 75 },
    ],
    obstacle: { x: 210, y: 75, width: 80, height: 80, label: "Ouvrage" },
  },
];

export const missions: Mission[] = [
  {
    id: "transport",
    label: "Transport interne",
    description: "Déplacer des colis ou chariots entre deux points validés.",
    robots: ["h1", "r1"],
    action: "transférer la charge vers le point d’arrivée",
  },
  {
    id: "inspection",
    label: "Inspection visuelle",
    description: "Collecter des images des zones définies pour revue humaine.",
    robots: ["air"],
    action: "capturer les vues des ouvrages identifiés",
  },
  {
    id: "inventaire",
    label: "Inventaire visuel",
    description: "Relever visuellement des emplacements, sans validation automatique des stocks.",
    robots: ["air", "r1"],
    action: "relever les emplacements du plan simulé",
  },
  {
    id: "assistance",
    label: "Assistance opérateur",
    description: "Apporter un appui léger à un poste, avec validation humaine.",
    robots: ["h1"],
    action: "rejoindre le poste et attendre la confirmation",
  },
  {
    id: "surveillance",
    label: "Surveillance de site",
    description: "Parcourir un périmètre et signaler des images à analyser.",
    robots: ["air", "r1"],
    action: "parcourir le périmètre et transmettre les images",
  },
];

export function getSector(id: SectorId) {
  return sectors.find((sector) => sector.id === id) ?? sectors[0];
}

export function getMission(id: MissionId) {
  return missions.find((mission) => mission.id === id) ?? missions[0];
}

export function getMissionLog(sector: Sector, mission: Mission, step: number) {
  const logs = [
    `Consigne « ${mission.label} » reçue pour ${sector.label}.`,
    "Perception RGB initialisée ; obstacles et zones restreintes cartographiés dans la simulation.",
    `Plan fictif calculé pour ${mission.robots.map((robot) => robot.toUpperCase()).join(" + ")}.`,
    `Exécution simulée : ${mission.action}.`,
    "Rapport simulé disponible. Validation humaine requise.",
  ];
  return logs[step] ?? logs[0];
}
