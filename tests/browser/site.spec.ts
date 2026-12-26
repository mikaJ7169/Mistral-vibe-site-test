import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 1000 },
];

for (const viewport of viewports) {
  test(`responsive and console check at ${viewport.width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.getByRole("heading", { name: "Composez votre scénario opérationnel." }).waitFor();
    await page.screenshot({ path: `test-results/robostral-home-${viewport.width}.png` });

    const initialDimensions = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
    expect(initialDimensions.scrollWidth).toBeLessThanOrEqual(initialDimensions.width + 1);
    await page.locator("#flotte").scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    const finalDimensions = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
    expect(finalDimensions.scrollWidth).toBeLessThanOrEqual(finalDimensions.width + 1);
    expect(errors).toEqual([]);
  });
}

test("product tabs support keyboard and URL synchronization", async ({ page }) => {
  await page.goto("/?produit=h1#gamme");
  const h1Tab = page.getByRole("tab", { name: "Robostral H1" });
  await h1Tab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/produit=r1/);
  await expect(page.getByRole("tab", { name: "Robostral R1" })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#gamme").getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "product-tab-r1");
  await page.keyboard.press("End");
  await expect(page).toHaveURL(/produit=air/);
  await expect(page.getByRole("tab", { name: "Robostral Air" })).toBeFocused();
});

test("mission simulator explains incompatibilities and shows the reduced-motion final state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#missions");
  await page.getByRole("tab", { name: /Hôpital/i }).click();
  await expect(page.getByRole("button", { name: /Inspection visuelle/i })).toBeDisabled();
  await page.getByRole("button", { name: /Lancer la simulation/i }).click();
  await expect(page.getByRole("region", { name: "Rapport final simulé" })).toBeVisible();
  await page.getByRole("button", { name: "Confirmer la validation humaine" }).click();
  await expect(page.getByRole("button", { name: "Validation simulée confirmée" })).toBeDisabled();
});

test("mission controls pause and replay a running simulation", async ({ page }) => {
  await page.goto("/#missions");
  await page.getByRole("button", { name: /Lancer la simulation/i }).click();
  await expect(page.getByRole("status").filter({ hasText: "Simulation en cours" })).toBeVisible();
  await page.locator("#missions").getByRole("button", { name: "Pause", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Simulation en pause" })).toBeVisible();
  await page.locator("#missions").getByRole("button", { name: "Rejouer", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Simulation en cours" })).toBeVisible();
});

test("quote validation unlocks a real local download without a send request", async ({ page }) => {
  const postRequests: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") postRequests.push(request.url());
  });
  await page.goto("/#flotte");
  await page.getByRole("button", { name: /Préparer le récapitulatif/i }).click();
  await expect(page.getByText("Le récapitulatif ne peut pas être préparé :")).toBeVisible();
  await page.getByLabel(/Nom complet/).fill("Camille Martin");
  await page.getByLabel(/E-mail professionnel/).fill("camille@example.fr");
  await page.getByLabel(/Organisation/).fill("Industry Demo");
  await page.getByLabel(/^Fonction/).fill("Responsable logistique");
  await page.getByLabel(/J’ai relu ce récapitulatif/).check();
  await page.getByRole("button", { name: /Préparer le récapitulatif/i }).click();
  await expect(page.getByLabel("Exporter le récapitulatif")).toBeVisible();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Télécharger .txt" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("robostral-recap-fictif.txt");
  expect(postRequests).toEqual([]);
});

test("technology automatic reading has working play, pause and replay controls", async ({ page }) => {
  await page.goto("/#technologie", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Lancer la lecture automatique" }).click();
  await expect(page.getByRole("button", { name: "Lecture automatique en cours" })).toBeDisabled();
  await page.locator("#technologie").getByRole("button", { name: "Pause", exact: true }).click();
  await expect(page.getByRole("button", { name: "Lancer la lecture automatique" })).toBeEnabled();
  await page.locator("#technologie").getByRole("button", { name: "Rejouer", exact: true }).click();
  await expect(page.getByRole("button", { name: "Lecture automatique en cours" })).toBeDisabled();
});

test("mobile navigation opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await expect(page.getByRole("navigation", { name: "Navigation mobile" })).toBeVisible();
  await page.getByRole("navigation", { name: "Navigation mobile" }).getByRole("link", { name: /Missions/ }).click();
  await expect(page.getByRole("navigation", { name: "Navigation mobile" })).toHaveCount(0);
  await expect(page).toHaveURL(/#missions/);
});

test("rendered home page has no axe WCAG A or AA violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("heading", { name: "Composez votre scénario opérationnel." }).waitFor();
  for (const id of ["gamme", "missions", "technologie", "securite", "flotte"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
  }
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("all internal hash links resolve to real content", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator('a[href="#"]')).toHaveCount(0);
  const hashes = await page.locator('a[href*="#"]').evaluateAll((links) => links.flatMap((link) => {
    const url = new URL((link as HTMLAnchorElement).href);
    return url.pathname === window.location.pathname && url.hash ? [url.hash.slice(1)] : [];
  }));
  for (const id of new Set(hashes)) {
    await expect(page.locator(`[id="${id}"]`), `Ancre #${id}`).toHaveCount(1);
  }
});

test("prototype notices are visible and the mentions page passes axe", async ({ page }) => {
  await page.goto("/mentions", { waitUntil: "networkidle" });
  await expect(page.locator("main")).toContainText("Concept fictif créé pour une démonstration. H1, R1, Air, leurs caractéristiques, leurs prix et leurs disponibilités sont imaginaires. Robostral Navigate est un modèle Mistral réel. Ce site n’est pas une offre commerciale officielle.");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("reduced motion renders final states without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByText("Mission 04 / Entrepôt / Simulation", { exact: true })).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "Lancer la lecture automatique" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Lecture terminée / rapport" })).toBeVisible();
  const dimensions = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width + 1);
  expect(errors).toEqual([]);
});
