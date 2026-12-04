export interface PortfolioTheme {
  id: string;
  name: string;
  nameFa: string;
  heading: string;
  body: string;
  bg: string;
  bgAlt: string;
  bgImage?: string;
  text: string;
  textMuted: string;
  accent: string;
  border: string;
  borderStyle: string;
  card: string;
  cardBorder: string;
  tagBg: string;
  tagText: string;
  tagBorder: string;
  iconBg: string;
  iconColor: string;
  footerBg: string;
  footerText: string;
  footerMuted: string;
  footerBorder: string;
  btnBg: string;
  btnText: string;
  btnOutlineBorder: string;
  btnOutlineText: string;
  radius: string;
  borderW: string;
  headingWeight: number;
  headingTransform: string;
  heroSize: string;
  heroAlign: string;
  swatchColor: string;
}

const GRAPH_PAPER_BG =
  "repeating-linear-gradient(rgba(29,78,216,0.10) 0px,rgba(29,78,216,0.10) 1px,transparent 1px,transparent 32px),repeating-linear-gradient(90deg,rgba(29,78,216,0.10) 0px,rgba(29,78,216,0.10) 1px,transparent 1px,transparent 32px)";

export const themes: PortfolioTheme[] = [
  /* ───────── 1: Dark Minimal ───────── */
  {
    id: "dark",
    name: "Dark Minimal",
    nameFa: "تاریک مینیمال",
    heading: "'DM Sans', sans-serif",
    body: "'DM Sans', sans-serif",
    bg: "#0D0D0D",
    bgAlt: "#141414",
    text: "#F0F0F0",
    textMuted: "#808080",
    accent: "#888888",
    border: "#1F1F1F",
    borderStyle: "solid",
    card: "#161616",
    cardBorder: "#222222",
    tagBg: "#1A1A1A",
    tagText: "#808080",
    tagBorder: "transparent",
    iconBg: "#1A1A1A",
    iconColor: "#F0F0F0",
    footerBg: "#080808",
    footerText: "#F0F0F0",
    footerMuted: "#555555",
    footerBorder: "#1A1A1A",
    btnBg: "#F0F0F0",
    btnText: "#0D0D0D",
    btnOutlineBorder: "#333333",
    btnOutlineText: "#F0F0F0",
    radius: "8px",
    borderW: "1px",
    headingWeight: 600,
    headingTransform: "none",
    heroSize: "52px",
    heroAlign: "left",
    swatchColor: "#222222",
  },

  /* ───────── 2: Handwriting / دست‌نوشته ───────── */
  {
    id: "handwriting",
    name: "Handwriting",
    nameFa: "دست‌نوشته",
    heading: "'Vazirmatn', sans-serif",
    body: "'Vazirmatn', sans-serif",
    bg: "#FBF7EE",
    bgAlt: "#F5EFE0",
    text: "#2B1D0E",
    textMuted: "#7A6448",
    accent: "#1A3A8F",
    border: "#C8A882",
    borderStyle: "dashed",
    card: "#FFFDF5",
    cardBorder: "#D4BA96",
    tagBg: "#EEE3CC",
    tagText: "#5A3E24",
    tagBorder: "#C8A882",
    iconBg: "#EDE0C8",
    iconColor: "#1A3A8F",
    footerBg: "#2B1D0E",
    footerText: "#F5EFE0",
    footerMuted: "#9A8060",
    footerBorder: "#4A3820",
    btnBg: "#1A3A8F",
    btnText: "#FFFDF5",
    btnOutlineBorder: "#C8A882",
    btnOutlineText: "#2B1D0E",
    radius: "4px",
    borderW: "2px",
    headingWeight: 700,
    headingTransform: "none",
    heroSize: "50px",
    heroAlign: "left",
    swatchColor: "#FBF7EE",
  },

  /* ───────── 3: Notebook / دفترچه چهارخونه ───────── */
  {
    id: "notebook",
    name: "Notebook",
    nameFa: "دفترچه",
    heading: "'Vazirmatn', sans-serif",
    body: "'Vazirmatn', sans-serif",
    bg: "#EFF3FF",
    bgAlt: "#E4EAFF",
    bgImage: GRAPH_PAPER_BG,
    text: "#1A2744",
    textMuted: "#4A5A80",
    accent: "#1D4ED8",
    border: "#B0C0E8",
    borderStyle: "solid",
    card: "#FFFFFF",
    cardBorder: "#C0CFEE",
    tagBg: "#DDEAFF",
    tagText: "#1D4ED8",
    tagBorder: "#B0C8F0",
    iconBg: "#DDEAFF",
    iconColor: "#1D4ED8",
    footerBg: "#1A2744",
    footerText: "#EFF3FF",
    footerMuted: "#7A8FB8",
    footerBorder: "#2A3A60",
    btnBg: "#1D4ED8",
    btnText: "#FFFFFF",
    btnOutlineBorder: "#B0C0E8",
    btnOutlineText: "#1A2744",
    radius: "0px",
    borderW: "1px",
    headingWeight: 700,
    headingTransform: "none",
    heroSize: "52px",
    heroAlign: "left",
    swatchColor: "#EFF3FF",
  },

  /* ───────── 4: Bauhaus / باوهاوس ───────── */
  {
    id: "bauhaus",
    name: "Bauhaus",
    nameFa: "باوهاوس",
    heading: "'Vazirmatn', sans-serif",
    body: "'Vazirmatn', sans-serif",
    bg: "#FFFDF0",
    bgAlt: "#F5F2DC",
    text: "#0A0A0A",
    textMuted: "#555555",
    accent: "#D62828",
    border: "#0A0A0A",
    borderStyle: "solid",
    card: "#FFFFFF",
    cardBorder: "#0A0A0A",
    tagBg: "#0A0A0A",
    tagText: "#FFFDF0",
    tagBorder: "#0A0A0A",
    iconBg: "#D62828",
    iconColor: "#FFFFFF",
    footerBg: "#0A0A0A",
    footerText: "#FFFDF0",
    footerMuted: "#888888",
    footerBorder: "#333333",
    btnBg: "#D62828",
    btnText: "#FFFFFF",
    btnOutlineBorder: "#0A0A0A",
    btnOutlineText: "#0A0A0A",
    radius: "0px",
    borderW: "2px",
    headingWeight: 900,
    headingTransform: "none",
    heroSize: "58px",
    heroAlign: "left",
    swatchColor: "#D62828",
  },

  /* ───────── 5: Editorial / مجله ───────── */
  {
    id: "editorial",
    name: "Editorial",
    nameFa: "مجله",
    heading: "'Vazirmatn', sans-serif",
    body: "'Vazirmatn', sans-serif",
    bg: "#FDFAF5",
    bgAlt: "#F6F0E8",
    text: "#1C1208",
    textMuted: "#8A7868",
    accent: "#B85C2A",
    border: "#E4D8C8",
    borderStyle: "solid",
    card: "#FEFCF9",
    cardBorder: "#E8DDD0",
    tagBg: "#F0E8DC",
    tagText: "#8A4820",
    tagBorder: "#D8C8B4",
    iconBg: "#F0E4D4",
    iconColor: "#B85C2A",
    footerBg: "#1C1208",
    footerText: "#FDFAF5",
    footerMuted: "#7A6858",
    footerBorder: "#2E2010",
    btnBg: "#B85C2A",
    btnText: "#FDFAF5",
    btnOutlineBorder: "#D8C8B4",
    btnOutlineText: "#1C1208",
    radius: "12px",
    borderW: "1px",
    headingWeight: 400,
    headingTransform: "none",
    heroSize: "50px",
    heroAlign: "left",
    swatchColor: "#B85C2A",
  },
];
