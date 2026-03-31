"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-paper/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        )}
      >
        <div className="container-wide">
          <nav
            className="flex items-center justify-between h-16"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="Hackverse Software Solutions — Home"
            >
              <span className="font-mono text-sm font-medium tracking-widest uppercase text-carbon">
                Hackverse
              </span>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-8" role="list">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "text-sm transition-colors duration-200 font-medium",
                      isActive(item.href)
                        ? "text-carbon"
                        : "text-[#555] hover:text-carbon"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/contact"
                className={cn(
                  "text-sm transition-colors duration-200 font-medium",
                  isActive("/contact")
                    ? "text-carbon"
                    : "text-[#555] hover:text-carbon"
                )}
              >
                Contact
              </Link>
              <a
                href="https://stellaai.pro"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-carbon text-paper text-sm font-medium rounded-lg hover:bg-graphite transition-colors duration-200"
              >
                Discover Stella AI
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 -mr-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X size={20} strokeWidth={1.5} />
              ) : (
                <Menu size={20} strokeWidth={1.5} />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-paper flex flex-col md:hidden transition-all duration-300",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!menuOpen}
      >
        <div className="container-wide pt-24 pb-8 flex flex-col h-full">
          <ul className="flex flex-col gap-2" role="list">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block py-4 text-2xl font-semibold border-b border-border tracking-tight",
                    isActive(item.href) ? "text-carbon" : "text-[#555]"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className={cn(
                  "block py-4 text-2xl font-semibold border-b border-border tracking-tight",
                  isActive("/contact") ? "text-carbon" : "text-[#555]"
                )}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="mt-auto">
            <a
              href="https://stellaai.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 bg-carbon text-paper font-medium rounded-xl"
            >
              Discover Stella AI
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
