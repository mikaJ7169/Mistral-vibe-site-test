import { describe, expect, it } from "vitest";
import { calculateEstimate, defaultFleetSelection, formatPrice, type FleetSelection } from "@/lib/pricing";

const selection = (): FleetSelection => ({
  ...defaultFleetSelection,
  quantities: { ...defaultFleetSelection.quantities },
  options: [...defaultFleetSelection.options],
});

describe("calculateEstimate", () => {
  it("adds hardware, environment and selected options from the central data", () => {
    const estimate = calculateEstimate(selection());
    expect(estimate.hardware).toBe(88000);
    expect(estimate.optionsTotal).toBe(4900);
    expect(estimate.total).toBe(92900);
    expect(estimate.robotCount).toBe(3);
  });

  it("does not charge environment or options for an empty fleet", () => {
    const empty = selection();
    empty.quantities = { h1: 0, r1: 0, air: 0 };
    empty.environment = "site-industriel";
    const estimate = calculateEstimate(empty);
    expect(estimate.environmentFee).toBe(0);
    expect(estimate.optionsTotal).toBe(0);
    expect(estimate.total).toBe(0);
  });

  it("updates totals when quantities and options change", () => {
    const changed = selection();
    changed.quantities.h1 = 2;
    changed.quantities.air = 0;
    changed.environment = "industrie";
    changed.options = ["formation"];
    const estimate = calculateEstimate(changed);
    expect(estimate.hardware).toBe(120000);
    expect(estimate.environmentFee).toBe(2500);
    expect(estimate.optionsTotal).toBe(2400);
    expect(estimate.total).toBe(124900);
  });

  it("formats prices in euros", () => {
    expect(formatPrice(92900).replace(/\s/g, " ")).toBe("92 900 €");
  });
});
