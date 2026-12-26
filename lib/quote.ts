import { calculateEstimate, formatPrice, productLabels, type FleetSelection } from "./pricing";
import type { ProductId } from "./products";

export type QuoteFields = {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
  consent: boolean;
};

export type QuoteErrors = Partial<Record<keyof QuoteFields | "fleet", string>>;

export const initialQuoteFields: QuoteFields = {
  name: "",
  email: "",
  company: "",
  role: "",
  message: "",
  consent: false,
};

export function validateQuote(fields: QuoteFields, selection: FleetSelection): QuoteErrors {
  const errors: QuoteErrors = {};
  if (fields.name.trim().length < 2) errors.name = "Indiquez votre nom complet.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Saisissez une adresse e-mail professionnelle valide.";
  }
  if (fields.company.trim().length < 2) errors.company = "Indiquez le nom de votre organisation.";
  if (fields.role.trim().length < 2) errors.role = "Précisez votre fonction.";
  if (!fields.consent) errors.consent = "Confirmez avoir relu ce récapitulatif fictif.";
  if (calculateEstimate(selection).robotCount === 0) errors.fleet = "Ajoutez au moins un robot à votre flotte.";
  return errors;
}

export function buildQuoteText(fields: QuoteFields, selection: FleetSelection) {
  const estimate = calculateEstimate(selection);
  const lines = [
    "ROBOSTRAL — RÉCAPITULATIF DE DEMANDE FICTIVE",
    "Aucun message n’a été envoyé. Ce document est une simulation sans valeur contractuelle.",
    "",
    "CONTACT",
    `Nom : ${fields.name.trim()}`,
    `E-mail : ${fields.email.trim()}`,
    `Organisation : ${fields.company.trim()}`,
    `Fonction : ${fields.role.trim()}`,
    fields.message.trim() ? `Contexte : ${fields.message.trim()}` : "Contexte : non renseigné",
    "",
    "FLOTTE IMAGINAIRE",
  ];

  (Object.keys(productLabels) as ProductId[]).forEach((id) => {
    const quantity = selection.quantities[id];
    if (quantity > 0) lines.push(`${productLabels[id]} : ${quantity}`);
  });
  lines.push(`Environnement : ${estimate.environment.label}`);
  estimate.options.forEach((option) => lines.push(`Option : ${option.label}`));
  lines.push("", "ESTIMATION FICTIVE HT", `Matériel imaginaire : ${formatPrice(estimate.hardware)}`);
  lines.push(`Préparation environnement : ${formatPrice(estimate.environmentFee)}`);
  lines.push(`Options : ${formatPrice(estimate.optionsTotal)}`);
  lines.push(`Total indicatif : ${formatPrice(estimate.total)} HT`);
  lines.push("", "Concept fictif. H1, R1, Air, leurs caractéristiques, prix et disponibilités sont imaginaires.");
  lines.push("Robostral Navigate est un modèle Mistral réel. Ceci n’est pas une offre commerciale officielle.");
  return lines.join("\n");
}
