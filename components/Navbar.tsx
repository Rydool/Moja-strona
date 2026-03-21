"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="relative max-w-6xl mx-auto p-4 flex items-center">

        {/* Logo po lewej */}
        <Link href="/" className="font-bold text-xl">
          Kacper
        </Link>

        {/* Linki idealnie wyśrodkowane */}
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex space-x-10">
          <Link href="/#about" className="hover:text-blue-500">
            O mnie
          </Link>
          <Link href="/#projects" className="hover:text-blue-500">
            Projekty
          </Link>
          <Link href="/#certificates" className="hover:text-blue-500">
            Certyfikaty
          </Link>
          <Link href="/#contact" className="hover:text-blue-500">
            Kontakt
          </Link>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden absolute right-4 text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Menu mobilne */}
        {open && (
          <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 space-y-4 md:hidden">
            <Link href="/#about" onClick={() => setOpen(false)}>
              O mnie
            </Link>
            <Link href="/#projects" onClick={() => setOpen(false)}>
              Projekty
            </Link>
            <Link href="/#certificates" onClick={() => setOpen(false)}>
              Certyfikaty
            </Link>
            <Link href="/#contact" onClick={() => setOpen(false)}>
              Kontakt
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
