"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ModeToggle } from "./mode-toggle";
import logo from "./images/logo.png";

const navLinks = [
  { name: "Features", href: "/#features" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rw-border bg-white/95 text-rw-text backdrop-blur-md dark:border-white/10 dark:bg-[#16202a]/95 dark:text-white">
      <nav className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-6 sm:h-[72px]">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-rw-text transition-opacity hover:opacity-85 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-[8px] border border-rw-border bg-rw-tint dark:border-white/15 dark:bg-white/10">
            <Image
              src={logo}
              alt="Rewardive"
              width={36}
              height={36}
              sizes="36px"
              priority
              className="h-9 w-9 object-cover"
            />
          </span>
          <span className="text-xl font-bold tracking-[-0.03em]">rewardive</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[15px] font-medium text-rw-text-2 transition-colors hover:text-rw-band dark:text-[#c9d4de] dark:hover:text-rw-lime"
            >
              {link.name}
            </Link>
          ))}
          <ModeToggle />
          <Link
            href="/#download"
            className="inline-flex h-10 items-center justify-center rounded-control bg-rw-band px-5 text-[14px] font-semibold text-white transition-colors hover:bg-rw-band-hover dark:bg-rw-lime dark:text-rw-on-bright dark:hover:bg-rw-lime-hover"
          >
            Download App
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <ModeToggle />
          <button
            type="button"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-control text-rw-text transition-colors hover:bg-rw-tint dark:text-white dark:hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-rw-border bg-white px-6 py-5 dark:border-white/10 dark:bg-[#16202a] md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-rw-text-2 transition-colors hover:bg-rw-tint hover:text-rw-text dark:text-[#c9d4de] dark:hover:bg-white/10 dark:hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/#download"
              className="mt-3 inline-flex h-11 w-fit items-center justify-center rounded-control bg-rw-band px-6 text-[15px] font-semibold text-white transition-colors hover:bg-rw-band-hover dark:bg-rw-lime dark:text-rw-on-bright dark:hover:bg-rw-lime-hover"
              onClick={() => setMobileMenuOpen(false)}
            >
              Download App
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
