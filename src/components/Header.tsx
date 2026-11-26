"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "all", href: "/" },
  { label: "projects", href: "/work" },
  { label: "artwork", href: "/artwork" },
  { label: "ABOUT ME", href: "/about-me" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    const cleanPath = pathname?.replace(/\/$/, "") || "/";
    const cleanHref = href.replace(/\/$/, "") || "/";
    if (cleanHref === "/") {
      return cleanPath === "/" || cleanPath === "/all";
    }
    return cleanPath === cleanHref;
  };

  return (
    <>
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[99999] flex flex-col items-center justify-center px-[5%] pt-[50px]">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed top-[30px] right-[5%] w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <span className="relative block w-5 h-5">
              <span className="absolute left-1/2 top-0 w-[2px] h-5 bg-[#282828] rotate-45 block" />
              <span className="absolute left-1/2 top-0 w-[2px] h-5 bg-[#282828] -rotate-45 block" />
            </span>
          </button>
          <nav className="w-full text-center">
            {navLinks.map((item) => (
              <div key={item.href} className="block pb-[30px] text-center">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-[22px] leading-[32px] uppercase text-[#282828] ${
                    isActive(item.href) ? "font-bold" : "font-normal"
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>
        </div>
      )}

      <header className="site-header">
        <nav className="nav-container">
          {navLinks.map((item) => (
            <div key={item.href} className="nav-item">
              <Link
                href={item.href}
                className={isActive(item.href) ? "active" : ""}
              >
                {item.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="logo-wrap">
          <div className="logo-text">
            <Link href="/">Mariia Velykodna</Link>
          </div>
        </div>

        <div className="pf-nav-social" />

        <button
          type="button"
          aria-label="Open navigation"
          onClick={() => setMobileMenuOpen(true)}
          className="hamburger-click-area"
        >
          <div className="hamburger">
            <i />
            <i />
            <i />
          </div>
        </button>
      </header>
    </>
  );
}
