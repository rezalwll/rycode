import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { socialProfiles } from "../../src/content/social-networks";
import { analyticsDetail } from "../../src/lib/insights";

describe("Social profiles", () => {
  it("pairs each profile with a local icon and a supported click event", () => {
    const profiles = socialProfiles({});
    expect(profiles.map(({ href }) => href)).toEqual([
      "https://ble.ir/rycode",
      "https://www.instagram.com/rycode.ir/",
      "https://t.me/ry_code",
      "https://eitaa.com/rycode",
    ]);
    for (const { name, icon } of profiles) {
      expect(existsSync("public" + icon)).toBe(true);
      const action = name.toLowerCase();
      expect(analyticsDetail("contact_click", action)).toBe(action);
    }
  });

  it("uses saved profile links and falls back for empty settings", () => {
    const profiles = socialProfiles({
      "social.bale": "  ",
      "social.eitaa": " https://eitaa.com/example ",
    });
    expect(profiles[0].href).toBe("https://ble.ir/rycode");
    expect(profiles[3].href).toBe("https://eitaa.com/example");
  });
});
