import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// useContext: one shared place for theme + login state, so we don't pass props through every component.
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
  const navigate = useNavigate();

  // useEffect: apply the theme to <html> and save it whenever it changes.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((d) => !d);
  const login = () => {
    localStorage.setItem("isLoggedIn", "true"); // Demo only, no real authentication.
    setLoggedIn(true);
  };
  const clearLogin = () => {
    localStorage.removeItem("isLoggedIn");
    setLoggedIn(false);
  };
  const logout = () => {
    clearLogin();
    navigate("/logout");
  };

  return (
    <AppContext.Provider value={{ darkMode, toggleTheme, loggedIn, login, logout, clearLogin }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook: components call useApp() instead of useContext(AppContext) directly.
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
