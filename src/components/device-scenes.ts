// Coordinates in the uncropped photo at a reference width of 500.
// Each display starts at its top left corner and runs clockwise.
export const referenceWidth = 500;
export type Corners = [number, number, number, number, number, number, number, number];
type Screen = {
  project: string;
  corners: Corners;
  mobile?: boolean;
  softFocus?: boolean;
  cropRatio?: number;
  // Keep foreground objects (hands, phones, etc.) in front of this display.
  visible?: [number, number][];
};
type Scene = {
  ratio: number;
  screens: Screen[];
  journalLabel?: { fa: string; en: string };
};

export const deviceScenes: Record<string, Scene> = {
  "/brand/website-design/hero-mist-agnia.webp": {
    ratio: 1402 / 1122,
    screens: [
      {
        project: "mist",
        mobile: true,
        corners: [390.5, 133, 481.1, 127.7, 471.1, 322.8, 377.3, 319.2],
      },
    ],
  },
  "/brand/website-design/closing-laptop.webp": {
    ratio: 3 / 2,
    screens: [{ project: "didman", corners: [115, 82, 379, 82, 381, 242, 114, 242] }],
  },
  "/brand/corporate-website/desktop-mobile.webp": {
    ratio: 3 / 2,
    screens: [
      {
        project: "didman",
        corners: [94, 49, 384, 49, 384, 219, 93, 219],
        visible: [
          [90, 45],
          [390, 45],
          [390, 143],
          [376, 143],
          [369, 147],
          [366, 154],
          [366, 222],
          [90, 222],
        ],
      },
      { project: "didman", mobile: true, corners: [369, 145, 433, 145, 433, 290, 369, 290] },
    ],
  },
  "/brand/channel-services/hero-workspace.webp": {
    ratio: 3 / 2,
    screens: [{ project: "parnian", corners: [80, 89, 254, 104, 279, 212, 103, 226] }],
  },
  "/brand/data-tools/excel-workspace.webp": {
    ratio: 3 / 2,
    screens: [
      {
        project: "pooliva",
        corners: [109, 83, 273, 99, 295, 219, 133, 228],
        visible: [
          [100, 80],
          [300, 80],
          [300, 230],
          [120, 230],
          [120, 178],
          [145, 178],
          [150, 173],
          [145, 125],
          [140, 120],
          [100, 118],
        ],
      },
    ],
  },
  "/brand/capabilities/business-site.webp": {
    ratio: 840 / 472,
    screens: [{ project: "notava", corners: [174, 24, 410, 35, 397, 192, 157, 169] }],
  },
  "/brand/capabilities/landing-redesign.webp": {
    ratio: 840 / 473,
    screens: [
      {
        project: "didman",
        corners: [107, 101, 275, 58, 326, 185, 141, 237],
        visible: [
          [90, 35],
          [340, 35],
          [340, 245],
          [119, 245],
          [149, 183],
          [151, 170],
          [149, 166],
          [142, 175],
          [127, 188],
          [123, 184],
          [127, 168],
          [139, 144],
          [141, 137],
          [136, 136],
          [107, 148],
        ],
      },
    ],
  },
  "/brand/capabilities/online-store.webp": {
    ratio: 840 / 473,
    screens: [
      {
        project: "chidar",
        corners: [220, 76, 357, 64, 394, 182, 251, 202],
        visible: [
          [205, 55],
          [400, 55],
          [400, 136],
          [369, 132],
          [361, 133],
          [359, 139],
          [365, 144],
          [400, 157],
          [400, 205],
          [380, 205],
          [364, 176],
          [352, 174],
          [350, 181],
          [335, 181],
          [322, 190],
          [312, 205],
          [210, 205],
        ],
      },
    ],
  },
  "/brand/capabilities/reporting-dashboard.webp": {
    ratio: 840 / 473,
    screens: [{ project: "pooliva", corners: [185, 36, 421, 42, 400, 240, 147, 208] }],
  },
  "/brand/home-service-cards/business-site.webp": {
    ratio: 16 / 9,
    screens: [
      {
        project: "didman",
        corners: [34, 59, 413, 59, 413, 232, 34, 232],
        visible: [
          [30, 55],
          [420, 55],
          [420, 69],
          [387, 69],
          [380, 73],
          [376, 82],
          [376, 235],
          [30, 235],
        ],
      },
      { project: "didman", mobile: true, corners: [380, 72, 462, 72, 462, 251, 380, 251] },
    ],
  },
  "/brand/home-service-cards/android-app.webp": {
    ratio: 16 / 9,
    screens: [
      { project: "mist", mobile: true, corners: [123, 10, 250, 18, 251, 267, 123, 270] },
      { project: "agnia", mobile: true, corners: [273, 45, 378, 34, 379, 260, 271, 258] },
    ],
  },
  "/brand/home-service-cards/telegram-order-bot.webp": {
    ratio: 16 / 9,
    screens: [
      {
        project: "veloura",
        mobile: true,
        corners: [96, 11, 225, 17, 264, 260, 131, 270],
        visible: [
          [85, 0],
          [250, 0],
          [250, 219],
          [255, 232],
          [272, 242],
          [272, 278],
          [85, 278],
        ],
      },
    ],
  },
  "/brand/home-service-cards/content-work.webp": {
    ratio: 16 / 9,
    screens: [{ project: "parnian", cropRatio: 3, corners: [60, 94, 455, 94, 455, 226, 60, 226] }],
  },
  "/brand/home-service-cards/landing-redesign.webp": {
    ratio: 16 / 9,
    screens: [{ project: "roshdahang", corners: [26, 0, 473, 0, 473, 252, 26, 252] }],
  },
  "/brand/home-service-cards/online-store.webp": {
    ratio: 16 / 9,
    screens: [
      {
        project: "sabina",
        corners: [50, 59, 430, 59, 430, 242, 50, 242],
        visible: [
          [48, 55],
          [435, 55],
          [435, 95],
          [380, 95],
          [372, 102],
          [372, 183],
          [380, 194],
          [435, 194],
          [435, 245],
          [48, 245],
        ],
      },
    ],
  },
  "/brand/service-editorial/telegram-order-workflow.webp": {
    ratio: 1280 / 853,
    screens: [
      {
        project: "chidar",
        corners: [167, 47, 426, 45, 426, 201, 168, 201],
        visible: [
          [160, 40],
          [430, 40],
          [430, 204],
          [168, 204],
          [161, 98],
        ],
      },
      { project: "chidar", mobile: true, corners: [80, 87, 157, 87, 169, 254, 92, 258] },
    ],
  },
  "/brand/service-editorial/wordpress-diagnostics.webp": {
    ratio: 1280 / 853,
    screens: [{ project: "zarvad", corners: [46, 62, 311, 73, 324, 218, 54, 233] }],
  },
  "/brand/software-service/desktop-workspace.webp": {
    ratio: 16 / 9,
    screens: [{ project: "mist", corners: [299, 128, 381, 128, 381, 179, 299, 179] }],
  },
  "/brand/software-service/phone-and-notebook.webp": {
    ratio: 16 / 9,
    screens: [{ project: "agnia", mobile: true, corners: [181, 181, 268, 164, 330, 370, 228, 389] }],
  },
  "/brand/project-rescue/code-workspace.webp": {
    ratio: 1680 / 760,
    screens: [{ project: "notava", corners: [15, -16, 215, -47, 252, 121, 51, 169] }],
  },
  "/brand/project-rescue/hero-code-desk.webp": {
    ratio: 1100 / 853,
    screens: [{ project: "veloura", corners: [72, 110, 298, 103, 321, 249, 94, 280] }],
  },
  "/brand/project-rescue/process-workspace.webp": {
    ratio: 3 / 2,
    screens: [
      { project: "chidar", corners: [-25, 164, 37, 168, 44, 219, -24, 232] },
      { project: "parnian", corners: [73, 169, 103, 171, 108, 204, 77, 209] },
      { project: "mist", corners: [121, 170, 137, 170, 140, 195, 124, 198] },
      { project: "notava", corners: [228, 179, 245, 179, 245, 190, 228, 190] },
    ],
  },
  "/brand/project-rescue/service-connected-equipment.webp": {
    ratio: 4 / 3,
    screens: [{ project: "mist", mobile: true, corners: [437, -53, 530, -48, 477, 190, 390, 180] }],
  },
  "/brand/seo-growth/search-analysis.webp": {
    ratio: 2,
    screens: [{ project: "roshdahang", corners: [123, 27, 286, 16, 301, 118, 136, 136] }],
  },
  "/brand/seo-growth/project-estimate.webp": {
    ratio: 3 / 2,
    screens: [{ project: "pooliva", softFocus: true, corners: [136, -55, 439, -48, 420, 97, 146, 98] }],
  },
  "/brand/journal/business/compare.webp": {
    ratio: 1.6,
    screens: [
      { project: "notava", corners: [-80, -58, 261, -12, 261, 150, -80, 145] },
      { project: "notava", corners: [317, 106, 489, 109, 490, 220, 308, 204] },
    ],
  },
  "/brand/journal/business/data.webp": {
    journalLabel: {
      fa: "کارشناس در حال بررسی سایت پولیوا روی لپ‌تاپ",
      en: "An analyst viewing the Pooliva website on a laptop",
    },
    ratio: 1.6,
    screens: [{ project: "pooliva", corners: [-28, 87, 248, -27, 322, 152, 55, 296] }],
  },
  "/brand/journal/business/growth.webp": {
    journalLabel: {
      fa: "سایت رشدآهنگ روی لپ‌تاپ کنار چراغ مطالعه و دفتر",
      en: "The Roshdahang site on a laptop beside a desk lamp and notebook",
    },
    ratio: 1.6,
    screens: [{ project: "roshdahang", corners: [197, 120, 386, 102, 393, 211, 205, 234] }],
  },
  "/brand/journal/business/software.webp": {
    journalLabel: {
      fa: "دو همکار در حال بررسی سایت چیدار روی لپ‌تاپ",
      en: "Two colleagues reviewing the Chidar website on a laptop",
    },
    ratio: 1.6,
    screens: [
      {
        project: "chidar",
        corners: [215, 103, 360, 60, 388, 164, 245, 203],
        visible: [
          [200, 50],
          [400, 50],
          [400, 154],
          [371, 139],
          [357, 138],
          [347, 143],
          [319, 135],
          [316, 139],
          [325, 147],
          [350, 160],
          [334, 165],
          [331, 171],
          [337, 175],
          [380, 174],
          [395, 183],
          [210, 210],
        ],
      },
    ],
  },
  "/brand/journal/business/support.webp": {
    journalLabel: {
      fa: "فروشگاه طلای زرواد روی لپ‌تاپ در فضای کار با نور آبی",
      en: "The Zarvad jewelry store on a laptop in a blue-lit workspace",
    },
    ratio: 1.6,
    screens: [{ project: "zarvad", corners: [155, 60, 390, 60, 391, 208, 155, 208] }],
  },
};
