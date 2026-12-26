import { describe, expect, it } from "vitest";
import { defaultFleetSelection, type FleetSelection } from "@/lib/pricing";
import { buildQuoteText, initialQuoteFields, validateQuote, type QuoteFields } from "@/lib/quote";

const validFields: QuoteFields = {
  name: "Camille Martin",
  email: "camille@example.fr",
  company: "Industry Demo",
  role: "Directrice des opérations",
  message: "Flux entre deux bâtiments.",
  consent: true,
};

const selection = (): FleetSelection => ({
  ...defaultFleetSelection,
  quantities: { ...defaultFleetSelection.quantities },
  options: [...defaultFleetSelection.options],
});

describe("quote validation", () => {
  it("accepts complete fields and a non-empty fleet", () => {
    expect(validateQuote(validFields, selection())).toEqual({});
  });

  it("returns accessible field errors and a fleet error", () => {
    const empty = selection();
    empty.quantities = { h1: 0, r1: 0, air: 0 };
    const errors = validateQuote(initialQuoteFields, empty);
    expect(errors).toMatchObject({
      name: expect.any(String),
      email: expect.any(String),
      company: expect.any(String),
      role: expect.any(String),
      consent: expect.any(String),
      fleet: expect.any(String),
    });
  });

  it("rejects an invalid email", () => {
    expect(validateQuote({ ...validFields, email: "camille@" }, selection()).email).toBeDefined();
  });

  it("builds an explicitly fictional local export", () => {
    const text = buildQuoteText(validFields, selection());
    expect(text).toContain("Aucun message n’a été envoyé");
    expect(text).toContain("Robostral H1 : 1");
    expect(text).toContain("ESTIMATION FICTIVE HT");
    expect(text).toContain("n’est pas une offre commerciale officielle");
  });
});
