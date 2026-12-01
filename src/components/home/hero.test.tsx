import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

/* The live panel's animation asks about reduced motion. */
beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

/* WHATSAPP_URL is read from the env when contact.ts loads, so each case
   imports the hero afresh. */
async function renderHero() {
  const { Hero } = await import("./hero");
  render(<Hero />);
}

describe("hero 'Rather talk?' line", () => {
  it("offers WhatsApp when the number is set", async () => {
    vi.stubEnv("WHATSAPP_NUMBER", "+1 868 555 0123");
    await renderHero();
    const link = screen.getByRole("link", { name: /Chat with us on WhatsApp/ });
    expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/18685550123\?text=/);
    expect(link.getAttribute("target")).toBe("_blank");
  });

  it("falls back to email without a WhatsApp number", async () => {
    vi.stubEnv("WHATSAPP_NUMBER", "");
    await renderHero();
    expect(screen.queryByRole("link", { name: /WhatsApp/ })).toBeNull();
    expect(screen.getByRole("link", { name: /^Email / }).getAttribute("href")).toMatch(/^mailto:/);
  });
});
