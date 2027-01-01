import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { colorBrandText } from "../../src/components/pages/rycode-services/brand-text";

describe("Brand text in public actions", () => {
  it.each(["همه خدمات رایکد", "همه خدمات رای‌کد", "All RYCODE services"])(
    "keeps %s together as a single flex item",
    (label) => {
      for (const attribute of ["data-fill-button", "data-secondary-action"]) {
        const link = createElement("a", { [attribute]: true }, label);
        expect(colorBrandText(link)).toBe(link);
      }
    },
  );

  it("still marks the brand within running text", () => {
    const paragraph = createElement("p", null, "خدمات رایکد");
    expect(renderToStaticMarkup(colorBrandText(paragraph))).toBe(
      '<p>خدمات <span class="rycode-brand-name">رایکد</span></p>',
    );
  });
});
