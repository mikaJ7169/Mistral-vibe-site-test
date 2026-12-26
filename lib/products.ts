export type ProductId = "h1" | "r1" | "air";

export type Product = {
  id: ProductId;
  name: string;
  index: string;
  family: string;
  tagline: string;
  description: string;
  missions: string[];
  environments: string[];
  specs: { label: string; value: string }[];
  supervision: string;
  output: string;
};

export const products: Product[] = [
  {
    id: "h1",
    name: "Robostral H1",
    index: "01",
    family: "Humanoïde professionnel",
    tagline: "L’assistant qui entre dans le geste de travail.",
    description:
      "H1 prend en charge la manutention légère, le transport de colis et l’assistance aux opérateurs. Sa silhouette humanoïde est pensée pour évoluer dans les espaces conçus pour les équipes, avec une supervision humaine constante.",
    missions: ["Transport de colis", "Assistance aux opérateurs", "Livraison interne"],
    environments: ["Entrepôt", "Usine", "Bâtiment tertiaire"],
    specs: [
      { label: "Charge conceptuelle", value: "8 kg" },
      { label: "Autonomie fictive", value: "6 h" },
      { label: "Vitesse fictive", value: "4 km/h" },
      { label: "Perception", value: "Caméra RGB" },
    ],
    supervision: "Validation humaine pour chaque manipulation critique",
    output: "Colis déposés et opérateurs assistés",
  },
  {
    id: "r1",
    name: "Robostral R1",
    index: "02",
    family: "Robot roulant autonome",
    tagline: "Le lien régulier entre les points de flux.",
    description:
      "R1 assure les rotations de chariots et les livraisons internes sur des trajectoires supervisées. Sa base roulante privilégie la régularité des flux et la coexistence avec les piétons dans les bâtiments logistiques et tertiaires.",
    missions: ["Transport de chariots", "Livraisons internes", "Logistique des bâtiments"],
    environments: ["Entrepôt", "Hôpital", "Bâtiment tertiaire"],
    specs: [
      { label: "Charge conceptuelle", value: "120 kg" },
      { label: "Autonomie fictive", value: "10 h" },
      { label: "Vitesse fictive", value: "7 km/h" },
      { label: "Perception", value: "Caméra RGB" },
    ],
    supervision: "Trajectoires validées et zones piétonnes réservées",
    output: "Flux internes cadencés et traçables",
  },
  {
    id: "air",
    name: "Robostral Air",
    index: "03",
    family: "Drone autonome",
    tagline: "Le regard qui atteint les hauteurs et les zones complexes.",
    description:
      "Air réalise des missions d’inspection visuelle, d’inventaire et de surveillance sur site industriel. Son vol autonome fictif complète les robots au sol en observant les zones hautes, sans se substituer aux contrôles réglementés.",
    missions: ["Inspection visuelle", "Inventaire en hauteur", "Surveillance de site"],
    environments: ["Site industriel", "Entrepôt", "Usine"],
    specs: [
      { label: "Mission conceptuelle", value: "Visuelle" },
      { label: "Autonomie fictive", value: "32 min" },
      { label: "Vitesse fictive", value: "4 m/s" },
      { label: "Perception", value: "Caméra RGB" },
    ],
    supervision: "Plan de vol validé et pilote humain joignable",
    output: "Images datées et anomalies à vérifier",
  },
];

export function isProductId(value: string | null): value is ProductId {
  return value === "h1" || value === "r1" || value === "air";
}

export function getProduct(id: ProductId) {
  return products.find((product) => product.id === id) ?? products[0];
}
