"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="w-full fixed top-0 left-0 z-50 pointer-events-none">
      <nav className="pointer-events-auto flex flex-col w-full md:w-11/12 lg:w-4/5 xl:max-w-4xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between px-5 sm:px-8 py-2.5">
          {/* Logo with SkillKwiz brand name and tagline */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={44}
              height={44}
              priority
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-lg sm:text-xl font-bold tracking-wide text-white font-serif">
                Skill<span className="text-[#f6c648]">Kwiz</span>
              </span>
              <span className="text-[10px] sm:text-[11px] text-white/90 tracking-tight -mt-0.5">
                How much do you know?
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group py-2.5 px-3 lg:px-4 text-sm lg:text-base transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#f6c648] font-semibold"
                      : "text-white hover:text-[#f6c648]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-1 h-0.5 bg-gradient-to-r from-[#c3dfff] to-[#f6c648] transform origin-left transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-1.5 rounded-md hover:bg-white/10 focus:outline-none z-20"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-3 px-4 bg-[#2a507d] rounded-b-3xl border-t border-white/15">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-2.5 text-base w-full text-center rounded-lg transition-colors ${
                    isActive
                      ? "text-[#f6c648] font-semibold bg-white/10"
                      : "text-white hover:bg-white/5"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
