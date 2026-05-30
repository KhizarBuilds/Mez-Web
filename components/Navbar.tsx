"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/reservations", label: "Reservations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-mez-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold text-mez-dark">Mez</span>
          <span className="hidden text-xs text-[#7E938A] sm:inline">
            book your perfect table
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-colors",
                pathname === link.href
                  ? "text-mez-accent"
                  : "text-[#4F4B43] hover:text-mez-accent"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/restaurants"
            className="rounded-xl bg-mez-dark px-4 py-2 text-sm font-semibold text-white hover:bg-mez-accent"
          >
            Book now
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-mez-border bg-white px-4 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold text-[#4F4B43]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
