import type { ProductId } from "./products";

export type EnvironmentId = "entrepot" | "industrie" | "tertiaire" | "site-industriel";
export type OptionId = "integration" | "formation" | "supervision";

export const productPrices: Record<ProductId, number> = {
  h1: 48000,
  r1: 24000,
  air: 16000,
};

export const productLabels: Record<ProductId, string> = {
  h1: "Robostral H1",
  r1: "Robostral R1",
  air: "Robostral Air",
};

export const environments: { id: EnvironmentId; label: string; fee: number }[] = [
  { id: "entrepot", label: "Entrepôt", fee: 0 },
  { id: "industrie", label: "Usine / industrie", fee: 2500 },
  { id: "tertiaire", label: "Bâtiment tertiaire ou hôpital", fee: 1800 },
  { id: "site-industriel", label: "Site industriel étendu", fee: 3500 },
];

export const fleetOptions: { id: OptionId; label: string; description: string; fee: number }[] = [
  {
    id: "integration",
    label: "Intégration sur site",
    description: "Cadrage fictif des parcours et paramétrage initial.",
    fee: 4900,
  },
  {
    id: "formation",
    label: "Formation des équipes",
    description: "Session fictive pour les supervisors et opérateurs.",
    fee: 2400,
  },
  {
    id: "supervision",
    label: "Console de supervision étendue",
    description: "Historique et alertes élargis, dans le concept.",
    fee: 3200,
  },
];

export type FleetSelection = {
  quantities: Record<ProductId, number>;
  environment: EnvironmentId;
  options: OptionId[];
};

export const defaultFleetSelection: FleetSelection = {
  quantities: { h1: 1, r1: 1, air: 1 },
  environment: "entrepot",
  options: ["integration"],
};

export function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function calculateEstimate(selection: FleetSelection) {
  const hardware = (Object.keys(productPrices) as ProductId[]).reduce(
    (total, id) => total + productPrices[id] * selection.quantities[id],
    0,
  );
  const robotCount = Object.values(selection.quantities).reduce((total, quantity) => total + quantity, 0);
  const environment = environments.find((item) => item.id === selection.environment) ?? environments[0];
  const environmentFee = robotCount > 0 ? environment.fee : 0;
  const options = fleetOptions.filter((option) => selection.options.includes(option.id));
  const optionsTotal = robotCount > 0 ? options.reduce((total, option) => total + option.fee, 0) : 0;

  return {
    hardware,
    robotCount,
    environment,
    environmentFee,
    options,
    optionsTotal,
    total: hardware + environmentFee + optionsTotal,
  };
}
