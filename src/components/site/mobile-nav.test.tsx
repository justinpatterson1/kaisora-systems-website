import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { NAV_ITEMS } from "@/lib/content/nav";

import { MobileNav } from "./mobile-nav";

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const toggle = () => screen.getByRole("button", { name: /menu/i });
const menu = () => screen.queryByRole("navigation", { name: "Menu" });

describe("mobile menu", () => {
  it("starts closed and opens with every nav link", () => {
    render(<MobileNav items={NAV_ITEMS} />);
    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(menu()).toBeNull();

    fireEvent.click(toggle());
    expect(toggle().getAttribute("aria-expanded")).toBe("true");
    for (const item of NAV_ITEMS) {
      expect(screen.getByRole("link", { name: item.label }).getAttribute("href")).toBe(item.href);
    }
  });

  it("closes on a link tap", () => {
    render(<MobileNav items={NAV_ITEMS} />);
    fireEvent.click(toggle());
    fireEvent.click(screen.getByRole("link", { name: NAV_ITEMS[0].label }));
    expect(menu()).toBeNull();
  });

  it("closes on Escape and returns focus to the button", () => {
    render(<MobileNav items={NAV_ITEMS} />);
    fireEvent.click(toggle());
    fireEvent.keyDown(document, { key: "Escape" });
    expect(menu()).toBeNull();
    expect(document.activeElement).toBe(toggle());
  });
});
