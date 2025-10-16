// components/context/ThemeContext.tsx
import React from "react";

export type ThemeType = "light" | "dark";

export const ThemeContext = React.createContext<{
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
}>({
  theme: "light",
  setTheme: () => {},
});

export default ThemeContext; // 👈had an error b4, had to fix expo warning after using expo-doctor
