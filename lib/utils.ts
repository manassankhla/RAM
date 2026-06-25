export function normalize(val: string | undefined): string {
  if (!val) return "";
  return val.trim().toLowerCase();
}

// Map related colors for soft matching
const COLOR_FAMILIES: Record<string, string[]> = {
  red: ["red", "maroon", "burgundy", "crimson", "ruby", "scarlet"],
  green: ["green", "emerald", "olive", "mint", "teal", "sage"],
  blue: ["blue", "navy", "royal blue", "sapphire", "indigo", "sky blue", "cyan"],
  white: ["white", "cream", "ivory", "off-white", "beige", "silver"],
  black: ["black", "charcoal", "obsidian", "dark grey"],
  gold: ["gold", "champagne", "yellow", "rose gold", "bronze", "copper"],
  pink: ["pink", "rose", "blush", "magenta", "peach", "fuchsia"]
};

export function areColorsCompatible(color1: string, color2: string): { compatible: boolean; matchType: "exact" | "family" | "none" } {
  const c1 = normalize(color1);
  const c2 = normalize(color2);

  if (c1 === c2) {
    return { compatible: true, matchType: "exact" };
  }

  // Check if they belong to the same color family
  for (const [family, shades] of Object.entries(COLOR_FAMILIES)) {
    const belongsToFamily1 = family === c1 || shades.includes(c1);
    const belongsToFamily2 = family === c2 || shades.includes(c2);

    if (belongsToFamily1 && belongsToFamily2) {
      return { compatible: true, matchType: "family" };
    }
  }

  return { compatible: false, matchType: "none" };
}
