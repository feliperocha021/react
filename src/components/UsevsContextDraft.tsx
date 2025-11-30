import { useState, type ReactNode} from "react"
import { ThemeContext } from "../context/ThemeContext";
import CardDraft from "./CardDraft";

type ThemeProviderProps = {
  children: ReactNode;
};

type ThemeMode = "light" | "dark";

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<ThemeMode>("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      { children }
    </ThemeContext.Provider>
  );
};

const UsevsContextDraft = () => {
  return (
    <ThemeProvider>
      <CardDraft />
    </ThemeProvider>
  )
}

export default UsevsContextDraft
