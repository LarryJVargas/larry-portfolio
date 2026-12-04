import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("opens the Spanish home with identity first and no horizontal overflow", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("LARRY");
  await expect(page.locator(".bento > section").first()).toHaveClass(/identity/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("navigates the carousel by keyboard and keeps the case on language switch", async ({ page }) => {
  await page.goto("/es");
  await expect(page.getByRole("heading", { name: "FacturaFacilAI", exact: true })).toBeVisible();
  const next = page.getByRole("button", { name: "Proyecto siguiente" });
  await expect(next).toBeEnabled();
  await next.focus();
  await next.press("Enter");
  await expect(page.getByRole("heading", { name: "RetailFlow AI", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Ver caso de estudio" }).click();
  await expect(page).toHaveURL(/\/es\/projects\/retailflow-ai$/);
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/retailflow-ai$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByText("Deployed · v1.0.0", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: "Live demo", exact: true })).toHaveAttribute("href", "https://retailflow-ai-steel.vercel.app");
  await expect(page.getByRole("link", { name: "GitHub Release v1.0.0" })).toHaveAttribute("href", /releases\/tag\/v1\.0\.0$/);
});

test("opens both professional paths and a QA methodology", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: "Full Stack", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Software Development", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Larry Vargas · Home" }).click();
  await page.getByRole("link", { name: "QA Analyst" }).click();
  await page.getByRole("link", { name: "View methodology" }).nth(1).click();
  await expect(page).toHaveURL(/\/en\/qa\/api-testing$/);
  await expect(page.getByRole("heading", { name: "API testing", level: 1 })).toBeVisible();
  await expect(page.getByText("Public material pending.")).toBeVisible();
});

test("offers the FacturaFacilAI demo and presents Notes App as a walkthrough", async ({ page }) => {
  await page.goto("/es/projects/facturafacilai");
  await expect(page.getByRole("link", { name: "Ver demo", exact: true })).toHaveAttribute("href", "https://factura-facil-ai.vercel.app");
  await page.goto("/es/projects/notes-app");
  await expect(page.getByRole("heading", { name: "Flujo de uso" })).toBeVisible();
  const screenshot = page.getByRole("img", { name: /Notes App ejecutada localmente/ });
  await expect(screenshot).toBeVisible();
  await expect.poll(() => screenshot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole("link", { name: "Ver demo", exact: true })).toHaveCount(0);
});

test("offers a keyboard skip link and checks WCAG A/AA rules with axe", async ({ page }) => {
  await page.goto("/es");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Saltar al contenido" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(violations).toEqual([]);
});
