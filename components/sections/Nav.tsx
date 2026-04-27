"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Visit", href: "#visit" },
  { label: "Order & Pay", href: "#order-pay" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navHeight, setNavHeight] = useState(64);
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    setMobileMenuOpen(false);
  }, []);

  // Track nav height for mobile panel positioning
  useEffect(() => {
    if (!navRef.current) return;
    setNavHeight(navRef.current.offsetHeight);
  }, [mobileMenuOpen]);

  // Close mobile panel on outside click
  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleClick(e: MouseEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(e.target as Node) &&
        panelRef.current &&
        !panelRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [mobileMenuOpen]);

  // Close mobile panel on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border"
      >
        <div className="container flex items-center justify-between py-4">
          {/* Left: Logo + Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3"
          >
            <Image
              src="/images/logo.png"
              alt="Hannah & Morgan logo"
              width={36}
              height={36}
              className="rounded-full"
            />
            <div className="flex flex-col">
              <span className="font-bold text-base text-primary">
                Hannah &amp; Morgan
              </span>
              <span className="text-xs text-primary/70 font-medium">
                Whisk &amp; Fry
              </span>
            </div>
          </a>

          {/* Right: Desktop links */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-foreground/70 hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      {mobileMenuOpen && (
        <div
          ref={panelRef}
          className="fixed left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border shadow-lg md:hidden"
          style={{ top: navHeight }}
        >
          <div className="container flex flex-col py-4 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors py-3 px-2 rounded-md hover:bg-primary/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
