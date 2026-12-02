"use client";

import { useState, type ReactNode } from "react";

// The header menu. On wide screens it is a plain row of links. Below the width
// set in globals.css (.nb-menu) it collapses behind a button.
export default function HeaderMenu({
  label,
  openLabel,
  closeLabel,
  children,
}: {
  label: string;
  openLabel: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="nb-menu-btn"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6">
          {open ? <path d="M4 4l14 14M18 4L4 18" /> : <path d="M2 5h18M2 11h18M2 17h18" />}
        </svg>
      </button>
      <nav
        id="site-menu"
        className="nb-menu"
        data-open={open}
        aria-label={label}
        onClick={(e) => {
          // Close after choosing a link, so a same-page link does not leave the menu covering the page.
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        {children}
      </nav>
    </>
  );
}
