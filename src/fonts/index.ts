import localFont from "next/font/local";

// Geist Pixel, réduite aux caractères du site : le latin étendu pour Square,
// les seules lettres de « florin cuzeac » pour les quatre autres.
export const square = localFont({
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
  src: "./GeistPixel-Square.woff2",
  variable: "--font-square",
  weight: "500",
});

const grid = localFont({
  adjustFontFallback: false,
  preload: false,
  src: "./GeistPixel-Grid.woff2",
  variable: "--font-grid",
  weight: "500",
});

const circle = localFont({
  adjustFontFallback: false,
  preload: false,
  src: "./GeistPixel-Circle.woff2",
  variable: "--font-circle",
  weight: "500",
});

const triangle = localFont({
  adjustFontFallback: false,
  preload: false,
  src: "./GeistPixel-Triangle.woff2",
  variable: "--font-triangle",
  weight: "500",
});

const line = localFont({
  adjustFontFallback: false,
  preload: false,
  src: "./GeistPixel-Line.woff2",
  variable: "--font-line",
  weight: "500",
});

export const fontVariables = [square, grid, circle, triangle, line]
  .map((font) => font.variable)
  .join(" ");
