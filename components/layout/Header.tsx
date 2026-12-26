"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

const navigation = [
  { label: "Gamme", href: "/#gamme" },
  { label: "Missions", href: "/#missions" },
  { label: "Technologie", href: "/#technologie" },
  { label: "Sécurité", href: "/#securite" },
  { label: "Flotte", href: "/#flotte" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink/15 bg-paper/95 text-ink backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container-shell flex h-[74px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-700 underline-offset-8 transition-colors hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/#flotte" className="button-primary hidden !min-h-10 !px-4 !py-2 sm:inline-flex">
            Configurer ma flotte
            <ArrowIcon />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-ink p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {open ? (
                <path d="m4 4 14 14M18 4 4 18" stroke="currentColor" strokeWidth="1.5" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.5" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-navigation" className="border-t border-ink/15 bg-paper px-5 py-5 lg:hidden" aria-label="Navigation mobile">
          <ul className="container-shell flex flex-col !px-0">
            {navigation.map((item, index) => (
              <li key={item.label} className="border-b border-ink/10">
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-4 text-xl font-medium tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-neutral-500">0{index + 1}</span>
                </Link>
              </li>
            ))}
            <li className="pt-5 sm:hidden">
              <Link href="/#flotte" className="button-primary w-full" onClick={() => setOpen(false)}>
                Configurer ma flotte
                <ArrowIcon />
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
