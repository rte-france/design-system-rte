import { describe, expect, it } from "vitest";

import { DecorativeColor } from "../common/common-types";

import { computeBackgroundColor } from "./avatar.utils";

describe("computeBackgroundColor", () => {
  it("maps rouge-indication to the renamed rouge-indications token", () => {
    expect(computeBackgroundColor("icon", "decorative", "rouge-indication")).toBe(
      "var(--decorative-rouge-indications)",
    );
  });

  it.each<DecorativeColor>(["marine", "vert-indications", "jaune-indications"])(
    "keeps the token name identical for %s",
    (decorativeColor) => {
      expect(computeBackgroundColor("icon", "decorative", decorativeColor)).toBe(
        `var(--decorative-${decorativeColor})`,
      );
    },
  );
});
