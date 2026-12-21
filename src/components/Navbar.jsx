import React, { useState } from "react";
import profileImg from "../assets/img.jpg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0B]/90 backdrop-blur-md border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 shrink-0">
          <img
            src={profileImg}
            alt="Hassan Khan"
            className="w-[40px] h-[40px] rounded-full object-cover border border-[#26262A]"
          />
          <div className="flex flex-col">
            <span className="text-[16px] font-bold text-white leading-tight tracking-tight">
              HASSAN KHAN
            </span>
            <span className="text-[11px] text-zinc-400 tracking-widest uppercase leading-tight mt-0.5">
              AI ENGINEER
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] text-zinc-400 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-[14px] font-medium text-white border border-[#26262A] hover:border-zinc-500 rounded-md transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="px-4 py-2 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-md transition-colors duration-200"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
          className="lg:hidden p-2 text-zinc-400 hover:text-white border border-[#26262A] rounded-md"
        >
          {menuOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#0A0A0B] border-b border-[#26262A] px-4 pt-3 pb-5">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="text-[14px] text-zinc-400 hover:text-white py-1.5 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#26262A] flex flex-col gap-2.5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="w-full text-center px-4 py-2 text-[14px] font-medium text-white border border-[#26262A] hover:border-zinc-500 rounded-md transition-colors duration-200"
            >
              GitHub
            </a>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="w-full text-center px-4 py-2 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-md transition-colors duration-200"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;