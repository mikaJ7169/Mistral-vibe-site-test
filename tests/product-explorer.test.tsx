import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductExplorer } from "@/components/gamme/ProductExplorer";

const navigation = vi.hoisted(() => ({ replace: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: navigation.replace }),
  useSearchParams: () => new URLSearchParams("produit=r1"),
}));

describe("ProductExplorer", () => {
  it("reads the active product from the URL", () => {
    render(<ProductExplorer />);
    expect(screen.getByRole("tab", { name: "Robostral R1" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "product-tab-r1");
  });

  it("supports arrow keys and synchronizes selection with the URL", () => {
    render(<ProductExplorer />);
    const tabList = screen.getByRole("tablist", { name: "Modèles de robots" });
    fireEvent.keyDown(tabList, { key: "ArrowRight" });
    expect(navigation.replace).toHaveBeenCalledWith("/?produit=air#gamme", { scroll: false });
    expect(screen.getByRole("tab", { name: "Robostral Air" })).toHaveFocus();
  });
});
