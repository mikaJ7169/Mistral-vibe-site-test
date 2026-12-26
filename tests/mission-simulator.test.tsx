import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MissionSimulator } from "@/components/missions/MissionSimulator";

describe("MissionSimulator", () => {
  it("explains incompatible sector and mission combinations", () => {
    render(<MissionSimulator />);
    fireEvent.click(screen.getByRole("tab", { name: /Hôpital/i }));
    expect(screen.getByRole("button", { name: /Inspection visuelle/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Inspection visuelle/i })).toHaveTextContent("Combinaison non proposée dans ce concept.");
  });

  it("shows the final state directly with reduced motion and records human validation", () => {
    render(<MissionSimulator />);
    fireEvent.click(screen.getByRole("button", { name: /Lancer la simulation/i }));
    expect(screen.getByRole("region", { name: "Rapport final simulé" })).toBeVisible();
    expect(screen.getByText(/5 étapes simulées/i)).toBeVisible();
    expect(screen.getAllByText(/T\+0[02468]:00/).length).toBeGreaterThanOrEqual(5);
    fireEvent.click(screen.getByRole("button", { name: "Confirmer la validation humaine" }));
    expect(screen.getByRole("button", { name: "Validation simulée confirmée" })).toBeDisabled();
    expect(screen.getByText("État local : validé dans la simulation")).toBeVisible();
  });
});
