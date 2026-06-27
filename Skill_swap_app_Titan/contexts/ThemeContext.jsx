import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./ThemeContextData";
import { applyThemeToDocument } from "./ThemeContextUtils";

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("skillswap-theme");
    return saved ? saved === "dark" : false;
  });

  useEffect(() => {
    applyThemeToDocument(darkMode);
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const value = useMemo(
    () => ({
      darkMode,
      toggleTheme,
    }),
    [darkMode]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Re-export the hook
export { useTheme } from "./useTheme";




