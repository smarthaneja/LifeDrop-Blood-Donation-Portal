import { useEffect } from "react";
import { useLocation } from "react-router-dom";
// Scrolls to the top (or to a #section) every time the route changes.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50);
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
