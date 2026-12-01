import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/** Reset page navigation without overriding intentional in-page anchor links. */
export default function PageNavigation() {
  const { key, pathname, hash } = useLocation();

  useEffect(() => {
    if (!("scrollRestoration" in window.history)) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    if (hash) return;
    const reset = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    reset();
    // Reapply after route layout and menu focus restoration finish.
    const frame = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(frame);
  }, [key, pathname, hash]);

  return null;
}
