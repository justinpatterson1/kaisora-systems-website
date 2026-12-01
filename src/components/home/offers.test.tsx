import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { InterestProvider } from "@/components/interests/interest-provider";
import { OFFERS } from "@/lib/content/catalogue";

import { Offers } from "./offers";

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

describe("offer cards", () => {
  it("shows four included items and folds the rest, unless only one is left", () => {
    render(
      <InterestProvider>
        <Offers />
      </InterestProvider>,
    );

    for (const offer of OFFERS.filter((o) => o.id !== "custom-systems")) {
      const scope = within(screen.getByRole("group", { name: `What ${offer.title} includes` }));
      /* Every item is in the page (find-in-page and screen readers reach it). */
      for (const item of offer.scope) {
        expect(scope.getByText(item.split(": ").pop()!, { exact: false })).toBeTruthy();
      }
      const extra = offer.scope.length - 4;
      if (extra >= 2) {
        expect(scope.getByText(`Show ${extra} more included`)).toBeTruthy();
      } else {
        expect(scope.queryByText(/more included/)).toBeNull();
      }
    }
  });
});
