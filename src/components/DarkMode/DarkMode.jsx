import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import "./DarkMode.css";

const DarkMode = ({
  showLabel = false,
  showIndicator = true,
  className = "",
  size = "md",
}) => {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`
        theme_toggle
        ${isDark ? "is-dark" : "is-light"}
        theme_toggle--${size}
        ${className}
      `}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className="theme_toggle_icon" aria-hidden="true">
        <Sun className="theme_icon_sun" strokeWidth={1.9} />
        <Moon className="theme_icon_moon" strokeWidth={1.9} />
      </span>

      {showLabel && (
        <span className="theme_toggle_label">
          {isDark ? "Light Mode" : "Dark Mode"}
        </span>
      )}

      {showIndicator && (
        <span className="theme_toggle_indicator">
          <span className="theme_toggle_indicator_dot" />
          {isDark ? "Dark" : "Light"}
        </span>
      )}
    </button>
  );
};

export default DarkMode;
