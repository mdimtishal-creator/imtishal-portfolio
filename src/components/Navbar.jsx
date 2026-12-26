import { useState } from "react";
import { brand } from "../data/brand";

const links = [
  { href: "#/", label: "Home" },
  { href: "#/services", label: "Services" },
  { href: "#/demos", label: "Demos" },
  { href: "#/work", label: "Work" },
  { href: "#/card", label: "Digital Card" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-[#050505]/80 backdrop-blur-xl z-50 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition" />
            <img src={brand.photo} alt={brand.name} className="w-9 h-9 rounded-full object-cover border-2 border-white/20 relative z-10" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-base md:text-lg tracking-tight bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
              {brand.name}
            </span>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-blue-400/80">
              Digital Studio
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-400">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition">{l.label}</a>
          ))}
          <a href="#/enquiry" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-5 py-2 rounded-full font-semibold transition shadow-lg shadow-blue-500/20">
            Start a Project
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white text-2xl">☰</button>
      </div>

      {open && (
        <div className="md:hidden bg-[#050505]/95 border-b border-white/10 p-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-gray-300 hover:text-white font-medium">{l.label}</a>
          ))}
          <a href="#/enquiry" onClick={() => setOpen(false)} className="text-blue-400 font-bold mt-2">Start a Project</a>
        </div>
      )}
    </nav>
  );
}
