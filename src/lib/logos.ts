// Marks extracted from laivasanjose.betasman.com, served as cached SVG sprites in /public/logos.
// Each mark is a <g> drawn with currentColor; crops (sjIcon, laivaWord) reuse another mark with their own viewBox.
export const LOGOS = {
  laiva: { href: "/logos/brand.svg#laiva", viewBox: "0 0 92 63" },
  laivaIcon: { href: "/logos/brand.svg#laivaIcon", viewBox: "0 0 97 108" },
  santaCasa: { href: "/logos/collection.svg#santaCasa", viewBox: "0 0 126 153" },
  caliza: { href: "/logos/collection.svg#caliza", viewBox: "0 0 320 52" },
  casaTasman: { href: "/logos/collection.svg#casaTasman", viewBox: "0 0 229 41" },
  amina: { href: "/logos/collection.svg#amina", viewBox: "0 0 207 41" },
  talavera: { href: "/logos/collection.svg#talavera", viewBox: "0 0 220 89" },
  casaSal: { href: "/logos/collection.svg#casaSal", viewBox: "0 0 70 103" },
  tasman: { href: "/logos/brand.svg#tasman", viewBox: "0 0 229 41" },
  sjIcon: { href: "/logos/brand.svg#laivaIcon", viewBox: "33.5 0 30 29.5" },
  laivaWord: { href: "/logos/brand.svg#laiva", viewBox: "0 0.4 92 33.8" },
} as const;
export type LogoName = keyof typeof LOGOS;
