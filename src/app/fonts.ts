import localFont from "next/font/local";

/**
 * Polices locales Celestia optimisées via Next.js Font Engine :
 * - Préchargement automatique (<link rel="preload">) dans le <head>
 * - Zéro Flash de police système (FOUT / FOIT)
 * - Injection directe des variables CSS --font-serif, --font-sans, --font-logo
 */

export const dmSerifDisplay = localFont({
  src: [
    {
      path: "../../public/DM_Serif_Display/DMSerifDisplay-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/DM_Serif_Display/DMSerifDisplay-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--next-font-serif",
  display: "swap",
  preload: true,
});

export const openSans = localFont({
  src: [
    {
      path: "../../public/Open_Sans/OpenSans-VariableFont_wdth,wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/Open_Sans/OpenSans-Italic-VariableFont_wdth,wght.ttf",
      style: "italic",
    },
  ],
  variable: "--next-font-sans",
  display: "swap",
  preload: true,
});

export const signatie = localFont({
  src: [
    {
      path: "../../public/signatie/Signatie.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--next-font-logo",
  // 'block' pour le logo : évite absolument d'afficher une police cursive par défaut hideuse avant que le logo ne soit prêt
  display: "block",
  preload: true,
});

