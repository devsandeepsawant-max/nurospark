"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, UserCircle2 } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/counselling", label: "Counselling" },
  { href: "/assessments", label: "Assessments" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-200",
        scrolled
          ? "bg-[#F8FAF8]/92 backdrop-blur-md border-b border-[#DFE6E0] shadow-[0_1px_12px_rgba(15,20,18,0.04)]"
          : "bg-[#F8FAF8]/95 border-b border-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[84px] sm:min-h-[98px] py-2 items-center justify-between gap-4">
          <BrandLogo />

          <nav className="hidden xl:flex items-center gap-0.5 shrink-0" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "text-[#0F1412] bg-[#EAF5EE]"
                      : "text-[#526056] hover:text-[#0F1412] hover:bg-black/[0.03]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium text-[#0F1412] hover:text-[#15803D] transition-colors"
            >
              <UserCircle2 className="h-4 w-4" aria-hidden="true" />
              Login
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1412] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#15803D] transition-colors shadow-sm"
            >
              Explore Courses
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFE6E0] bg-white text-[#0F1412] hover:bg-[#EAF5EE] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden border-b border-[#DFE6E0] bg-white"
          >
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                      active
                        ? "bg-[#EAF5EE] text-[#0F1412]"
                        : "text-[#526056] hover:bg-[#F8FAF8] hover:text-[#0F1412]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-3 border-t border-[#DFE6E0] flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFE6E0] px-4 py-3 text-[15px] font-medium text-[#0F1412]"
                >
                  <UserCircle2 className="h-4 w-4" />
                  Login / Admin Portal
                </Link>
                <Link
                  href="/courses"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1412] px-4 py-3 text-[15px] font-semibold text-white"
                >
                  Explore Courses
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

