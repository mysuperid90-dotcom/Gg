import { Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "700"],
  subsets: ["bengali", "latin"],
});

export const theme = {
  colors: {
    bg: "#070B16",
    bgAlt: "#0E1730",
    hero: "#FF4D7E", // THE hero color: max one element per frame
    accent: "#7DB8FF",
    text: "#F5F7FF",
    textDim: "#9AA6C4",
    glow: "rgba(255, 77, 126, 0.4)",
    mesh: {
      night: ["#1B3A6B", "#3A2A6B"],
      rain: ["#2C5FA8", "#17325F"],
      dream: ["#B5386E", "#5B3AA8"],
      warm: ["#8A3A6B", "#2A4B86"],
      dark: ["#142447", "#2A1740"],
      alert: ["#7A1236", "#10131F"],
    },
  },
  art: {
    ariyanShirt: "#3B6FD8",
    mayaKurta: "#FF9DBB",
    skin: "#F2C9A5",
    hair: "#12141C",
    trousers: "#1B2236",
    building: "#101A33",
    buildingDark: "#0B1328",
    windowDark: "#16213F",
    windowLit: "#F6D58E",
    ground: "#0A1124",
    silhouette: "#0C1530",
    umbrellas: ["#2A4B86", "#6B3A7A", "#2F6B6B", "#8A4A3A", "#4A4A8A"],
    sclera: "#F4ECE8",
    irisInner: "#7B5239",
    irisOuter: "#2A1A14",
    pupil: "#0A0706",
    lash: "#0B0A10",
    lidShadow: "rgba(0,0,0,0.45)",
    phoneBody: "#151B2E",
    screenTop: "#101A3A",
    screenBottom: "#05070F",
    barDim: "rgba(255,255,255,0.14)",
    barMid: "rgba(255,255,255,0.32)",
    cardBg: "rgba(255,255,255,0.12)",
    chipBg: "rgba(255,255,255,0.07)",
    black: "#000000",
  },
  fonts: { display: fontFamily, body: fontFamily },
  type: { lineHeight: 1.35 },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
    slow: { damping: 30, stiffness: 50, mass: 1 },
  },
  clamp: { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
} as const;
