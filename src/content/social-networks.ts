export const socialNetworks = [
  { name: "Bale", key: "social.bale", href: "https://ble.ir/rycode" },
  {
    name: "Instagram",
    key: "social.instagram",
    href: "https://www.instagram.com/rycode.ir/",
  },
  { name: "Telegram", key: "social.telegram", href: "https://t.me/ry_code" },
  { name: "Eitaa", key: "social.eitaa", href: "https://eitaa.com/rycode" },
] as const;

export function socialProfiles(settings: Record<string, unknown>) {
  return socialNetworks.map(({ name, key, href }) => {
    const configured = settings[key];
    return {
      name,
      icon: `/brand/social/${name.toLowerCase()}.svg`,
      href: typeof configured === "string" ? configured.trim() || href : href,
    };
  });
}
