import sharp from "sharp";
import { expect, it } from "vitest";
import { deviceScenes } from "@/components/device-scenes";
import { projectCapture, projectDesktopViews } from "@/lib/project-captures";

it("keeps scene coordinates aligned with the source photos", async () => {
  for (const [path, { ratio, screens }] of Object.entries(deviceScenes)) {
    const { width, height } = await sharp(`public${path}`).metadata();
    expect(width / height, path).toBeCloseTo(ratio, 3);
    for (const { corners } of screens) {
      // Clockwise, convex corners keep the perspective transform invertible.
      for (let i = 0; i < 8; i += 2) {
        const [x, y, a, b, c, d] = [...corners, ...corners].slice(i);
        expect((a - x) * (d - y) - (b - y) * (c - x), path).toBeGreaterThan(0);
      }
    }
  }
});

it("uses portrait captures for phones and landscape captures elsewhere", async () => {
  for (const { screens } of Object.values(deviceScenes)) {
    for (const { project, mobile } of screens) {
      const path = projectCapture(project, mobile);
      const { width, height } = await sharp(`public${path}`).metadata();
      expect(width < height, path).toBe(Boolean(mobile));
    }
  }
});

it("uses the bundled desktop view without replacing custom gallery images", () => {
  const uploaded = "/media/project.jpg";
  expect(
    projectDesktopViews("didman", [
      "/brand/portfolio/didman/01.webp",
      uploaded,
    ]),
  ).toEqual(["/brand/portfolio/desktop-views/didman.webp", uploaded]);
  expect(projectDesktopViews("didman", [uploaded])).toEqual([uploaded]);
});
