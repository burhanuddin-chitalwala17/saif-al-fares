"use client";

import { useEffect, useState } from "react";

export const themes = [
  { id: "royal", name: "Royal", color: "#400d0e", hint: "Maroon & gold, editorial" },
  { id: "fresh", name: "Fresh", color: "#108474", hint: "Bright, like your current site" },
  { id: "bloom", name: "Bloom", color: "#9e3b5b", hint: "Soft florals, feminine" },
] as const;
export type ThemeId = (typeof themes)[number]["id"];

const themeColor: Record<ThemeId, string> = { royal: "#2a0809", fresh: "#ffffff", bloom: "#fbf3f1" };

export function applyTheme(t: ThemeId) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("saf.theme", t);
  } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor[t]);
}

/** Presentation control so the client can compare the three directions on any page. */
export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("royal");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as ThemeId) || "royal");
  }, []);

  return (
    <div className={`theme-switch ${open ? "open" : ""}`}>
      <button className="theme-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="theme-dot" style={{ background: themes.find((t) => t.id === theme)?.color }} />
        Theme · {themes.find((t) => t.id === theme)?.name}
      </button>
      {open && (
        <div className="theme-menu" role="menu">
          {themes.map((t) => (
            <button
              key={t.id}
              role="menuitemradio"
              aria-checked={t.id === theme}
              className={t.id === theme ? "on" : ""}
              onClick={() => {
                applyTheme(t.id);
                setTheme(t.id);
                setOpen(false);
              }}
            >
              <span className="theme-dot" style={{ background: t.color }} />
              <span>
                <strong>{t.name}</strong>
                <small>{t.hint}</small>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
