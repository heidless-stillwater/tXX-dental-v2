"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToothIcon } from "@/components/icons/tooth-icon";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "AI Pro Tips", href: "#ai-tips" },
  { name: "Testimonials", href: "#testimonials" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    const sections = navLinks.map(link => document.getElementById(link.href.substring(1)));
    let currentSection = "";
    sections.forEach(section => {
      if (section && window.scrollY >= section.offsetTop - 150) {
        currentSection = `#${section.id}`;
      }
    });
    setActiveSection(currentSection);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    if (isMenuOpen) setIsMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={(e) => handleLinkClick(e, '#')}>
          <ToothIcon className="h-[25px] w-[25px] text-primary" />
          <span className="font-headline text-[23px] font-bold text-gray-800">Dental Dynamics</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`font-body text-[18px] font-semibold transition-colors hover:text-primary ${activeSection === link.href ? 'text-primary' : 'text-gray-600'}`}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <a href="tel:1234567890" className="flex items-center gap-2 text-[18px] font-semibold text-gray-700 hover:text-primary">
            <Phone className="h-4 w-4" />
            1234 567 890
          </a>
          <Button asChild className="text-[18px] font-bold">
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Start Here</a>
          </Button>
        </div>
        <button
          className="p-2 md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute w-full bg-white shadow-lg md:hidden">
          <nav className="flex flex-col items-center gap-4 p-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-body text-[18px] font-semibold text-gray-600 transition-colors hover:text-primary"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="font-body text-[18px] font-semibold text-gray-600 transition-colors hover:text-primary">Contact</a>
            <div className="mt-4 flex w-full flex-col items-center gap-4 border-t pt-4">
              <a href="tel:1234567890" className="flex items-center gap-2 text-[18px] font-semibold text-gray-700 hover:text-primary">
                <Phone className="h-4 w-4" />
                1234 567 890
              </a>
              <Button asChild className="w-full text-[18px] font-bold">
                <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Start Here</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
