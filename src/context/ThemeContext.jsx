import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext(null);

const isValidTheme = (theme) => theme === "dark" || theme === "light";

const readSavedTheme = (storageKey, defaultTheme) => {
  try {
    const savedTheme = localStorage.getItem(storageKey);

    return isValidTheme(savedTheme) ? savedTheme : defaultTheme;
  } catch {
    return defaultTheme;
  }
};

export const ThemeProvider = ({
  children,
  storageKey = "nexcart-storefront-theme",
  defaultTheme = "dark",
}) => {
  const initialTheme = isValidTheme(defaultTheme) ? defaultTheme : "dark";

  const [theme, setTheme] = useState(() =>
    readSavedTheme(storageKey, initialTheme),
  );

  // Apply theme to the document.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Persist selected theme.
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn("Could not save theme preference:", error);
    }
  }, [theme, storageKey]);

  // Toggle between dark and light.
  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }, []);

  // Set a specific theme.
  const changeTheme = useCallback((newTheme) => {
    if (isValidTheme(newTheme)) {
      setTheme(newTheme);
    }
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme: changeTheme,
      changeTheme,
      toggleTheme,
      isDark: theme === "dark",
      isLight: theme === "light",
    }),
    [theme, changeTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

// Custom hook.
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }

  return context;
};
