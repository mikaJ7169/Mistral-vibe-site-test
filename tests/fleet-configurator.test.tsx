import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FleetConfigurator } from "@/components/fleet/FleetConfigurator";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("produit=air"),
}));

describe("FleetConfigurator", () => {
  it("updates quantities and the fictional estimate", () => {
    render(<FleetConfigurator />);
    expect(screen.getByLabelText("Quantité de Robostral Air")).toHaveTextContent("1");
    fireEvent.click(screen.getByRole("button", { name: "Ajouter un Robostral H1" }));
    expect(screen.getByLabelText("Quantité de Robostral H1")).toHaveTextContent("2");
    expect(screen.getByText((content) => content.replace(/\s/g, " ") === "140 900 €")).toBeVisible();
  });

  it("shows validation errors and never simulates a successful send", async () => {
    render(<FleetConfigurator />);
    fireEvent.click(screen.getByRole("button", { name: /Préparer le récapitulatif/i }));
    expect(await screen.findByText("Le récapitulatif ne peut pas être préparé :")).toBeVisible();
    expect(screen.queryByLabelText("Exporter le récapitulatif")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nom complet/), { target: { value: "Camille Martin" } });
    fireEvent.change(screen.getByLabelText(/E-mail professionnel/), { target: { value: "camille@example.fr" } });
    fireEvent.change(screen.getByLabelText(/Organisation/), { target: { value: "Industry Demo" } });
    fireEvent.change(screen.getByLabelText(/^Fonction/), { target: { value: "Responsable logistique" } });
    fireEvent.click(screen.getByLabelText(/J’ai relu ce récapitulatif/));
    fireEvent.click(screen.getByRole("button", { name: /Préparer le récapitulatif/i }));

    await waitFor(() => expect(screen.getByLabelText("Exporter le récapitulatif")).toBeVisible());
    expect(screen.getByText(/Aucun message n’a été envoyé/)).toBeVisible();
    expect(screen.queryByText(/devis envoyé avec succès/i)).not.toBeInTheDocument();
  });

  it("copies the local recap when the browser clipboard is available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<FleetConfigurator />);
    fireEvent.change(screen.getByLabelText(/Nom complet/), { target: { value: "Camille Martin" } });
    fireEvent.change(screen.getByLabelText(/E-mail professionnel/), { target: { value: "camille@example.fr" } });
    fireEvent.change(screen.getByLabelText(/Organisation/), { target: { value: "Industry Demo" } });
    fireEvent.change(screen.getByLabelText(/^Fonction/), { target: { value: "Responsable logistique" } });
    fireEvent.click(screen.getByLabelText(/J’ai relu ce récapitulatif/));
    fireEvent.click(screen.getByRole("button", { name: /Préparer le récapitulatif/i }));
    const copyButton = await screen.findByRole("button", { name: "Copier le récapitulatif" });
    fireEvent.click(copyButton);
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(writeText.mock.calls[0][0]).toContain("ROBOSTRAL — RÉCAPITULATIF DE DEMANDE FICTIVE");
  });
});
