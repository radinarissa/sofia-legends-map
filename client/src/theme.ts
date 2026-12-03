import { createTheme } from "@mui/material/styles";
import type { ThemeMode } from "./types/theme";

const fontFamily = 'Calibri, Carlito, "Segoe UI", Arial, sans-serif';

export function createAppTheme(mode: ThemeMode) {
  const isNight = mode === "night";

  return createTheme({
    palette: {
      mode: isNight ? "dark" : "light",
      primary: isNight ? { main: "#60a5fa", dark: "#3b82f6" } : { main: "#2563eb", dark: "#1d4ed8" },
      text: isNight
        ? { primary: "#e5e9f0", secondary: "#a0a9b8" }
        : { primary: "#1f2937", secondary: "#5b6472" },
      background: isNight
        ? { default: "#0f141b", paper: "#18202b" }
        : { default: "#f5f6f8", paper: "#ffffff" },
      divider: isNight ? "#2b3543" : "#dfe3e8",
    },
    typography: {
      fontFamily,
      button: { textTransform: "none", fontWeight: 600 },
    },
    shape: { borderRadius: 8 },
  });
}