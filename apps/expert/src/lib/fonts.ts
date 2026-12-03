import localFont from "next/font/local";

export const dmSansFont = localFont({
  src: "../../node_modules/@repo/fonts/src/files/dm-sans/dm-sans-latin-wght-normal.woff2",
  variable: "--font-ui",
  display: "swap",
});

export const frauncesFont = localFont({
  src: "../../node_modules/@repo/fonts/src/files/fraunces/fraunces-latin-wght-normal.woff2",
  variable: "--font-display",
  display: "swap",
});

export const jetBrainsMonoFont = localFont({
  src: "../../node_modules/@repo/fonts/src/files/jetbrains-mono/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  display: "swap",
});

export const interFont = localFont({
  src: "../../node_modules/@repo/fonts/src/files/inter/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  display: "swap",
});

export const outfitFont = localFont({
  src: "../../node_modules/@repo/fonts/src/files/outfit/Outfit-VariableFont_wght.ttf",
  variable: "--font-outfit",
  display: "swap",
});
