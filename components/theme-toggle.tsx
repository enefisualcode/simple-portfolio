"use client";

// The current theme lives on <html data-theme>, set before paint by the script in app/layout.tsx.
export function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("portfolio-theme", next);
  };

  return <button className="theme-toggle" type="button" onClick={toggle} aria-label="Toggle dark mode" title="Toggle dark mode"><span className="icon-light" aria-hidden="true">◐</span><span className="icon-dark" aria-hidden="true">☀</span></button>;
}
