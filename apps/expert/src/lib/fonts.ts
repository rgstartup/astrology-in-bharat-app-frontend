import localFont from "next/font/local";

export const poppinsFont = localFont({
  src: [
    {
      path: "../../node_modules/@repo/design/fonts/files/poppins/Poppins-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@repo/design/fonts/files/poppins/Poppins-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@repo/design/fonts/files/poppins/Poppins-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@repo/design/fonts/files/poppins/Poppins-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const notoDevanagariFont = localFont({
  src: [
    {
      path: "../../node_modules/@repo/design/fonts/files/noto-sans-devanagari/noto-sans-devanagari-devanagari-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@repo/design/fonts/files/noto-sans-devanagari/noto-sans-devanagari-devanagari-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@repo/design/fonts/files/noto-sans-devanagari/noto-sans-devanagari-devanagari-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@repo/design/fonts/files/noto-sans-devanagari/noto-sans-devanagari-devanagari-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-devanagari",
  display: "swap",
});

export const dmSansFont = localFont({
  src: "../../node_modules/@repo/design/fonts/files/dm-sans/dm-sans-latin-wght-normal.woff2",
  variable: "--font-ui",
  display: "swap",
});

export const outfitFont = localFont({
  src: "../../node_modules/@repo/design/fonts/files/outfit/Outfit-VariableFont_wght.ttf",
  variable: "--font-display",
  display: "swap",
});

export const jetBrainsMonoFont = localFont({
  src: "../../node_modules/@repo/design/fonts/files/jetbrains-mono/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  display: "swap",
});
