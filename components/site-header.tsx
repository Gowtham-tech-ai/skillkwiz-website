
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-3 md:px-6">
      <nav className="relative mx-auto flex w-full max-w-6xl items-center justify-between rounded-b-[28px] bg-[#335f92] px-5 py-3 shadow-lg md:px-8 md:py-4">

        {/* SkillKwiz Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="SkillKwiz Home"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="SkillKwiz Logo"
            width={75}
            height={55}
            className="h-12 w-auto object-contain md:h-14"
          />

          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold tracking-wide text-[#69226f] md:text-2xl">
              SkillKwiz
            </span>
            <span className="text-[10px] font-medium text-white md:text-xs">
              How much do you know?
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-3 md:flex lg:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-2 py-3 text-sm font-medium transition-colors duration-300 lg:text-base ${
                pathname === link.href
                  ? "text-yellow-400"
                  : "text-white hover:text-yellow-300"
              }`}
            >
              {link.name}
              <span
                className={`absolute bottom-1 left-0 h-0.5 w-full origin-left bg-yellow-400 transition-transform duration-300 ${
                  pathname === link.href
                    ? "scale-x-100"
                    : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full mt-1 flex w-full flex-col overflow-hidden rounded-b-2xl bg-[#335f92] shadow-xl md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`border-t border-white/10 px-6 py-4 text-center font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-white/10 text-yellow-400"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}

      </nav>
    </header>
  );
}