import { createContext } from "react";

type ThemeType = {
  theme: string,
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeType | null>(null);

export const Theme = createContext<string>("");
