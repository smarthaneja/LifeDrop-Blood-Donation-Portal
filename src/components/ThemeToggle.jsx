import { useApp } from "../context/AppContext.jsx";

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useApp(); // useContext
  return (
    <button className="icon-btn" onClick={toggleTheme} aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}>
      {darkMode ? "☀️" : "🌙"}
    </button>
  );
}
