
"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-20 w-full border-b border-[#8ED6C5]/15 bg-[#153C3C]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">

        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tight text-[#F4F7EF]">
          Career<span className="text-[#FF9B54]">Pilot.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-9 md:flex">
          <a href="#" className="text-sm text-[#B4D0C9] transition hover:text-white">
            Home
          </a>

          <a href="#how-it-works" className="text-sm text-[#B4D0C9] transition hover:text-white">
            How It Works
          </a>

          <a href="#about" className="text-sm text-[#B4D0C9] transition hover:text-white">
            About
          </a>
        </div>

        {/* Desktop button */}
        <a
          href="#upload"
          className="hidden rounded-xl bg-[#FF9B54] px-5 py-2.5 text-sm font-semibold text-[#153C3C] transition hover:bg-[#F5B17D] md:inline-block"
        >
          Get Started
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-[#F4F7EF] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-[#8ED6C5]/15 px-6 py-6 md:hidden">
          <a href="#" onClick={() => setMenuOpen(false)} className="text-[#B4D0C9]">
            Home
          </a>

          <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-[#B4D0C9]">
            How It Works
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)} className="text-[#B4D0C9]">
            About
          </a>

          <a
            href="#upload"
            onClick={() => setMenuOpen(false)}
            className="w-fit rounded-xl bg-[#FF9B54] px-5 py-2.5 font-semibold text-[#153C3C]"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}
