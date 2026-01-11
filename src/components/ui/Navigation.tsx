'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useSceneStore } from '@/lib/store';

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isLoaded = useSceneStore((state) => state.isLoaded);
  const currentSection = useSceneStore((state) => state.currentSection);
  const scrollProgress = useSceneStore((state) => state.scrollProgress);

  useEffect(() => {
    if (!navRef.current || !isLoaded) return;

    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 1.5, ease: 'power3.out' }
    );
  }, [isLoaded]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: 'Home', section: 'hero' },
    { href: '#manufacturing', label: 'Manufacturing', section: 'manufacturing' },
    { href: '#healthcare', label: 'Healthcare', section: 'healthcare' },
    { href: '#cta', label: 'Contact', section: 'cta' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-4 opacity-0 transition-all duration-500 ${
        isScrolled ? 'bg-steel-950/90 backdrop-blur-xl' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white/10 p-1 group-hover:bg-white/20 transition-all duration-300">
            <img
              src="/images/logo.png"
              alt="Stoicheiodis Scientia"
              width={40}
              height={40}
              className="object-contain w-full h-full"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-white font-display font-bold text-lg leading-tight tracking-tight">
              Stoicheiodis
            </span>
            <span className="text-teal-400 text-xs font-medium tracking-wide">
              SCIENTIA
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative px-5 py-2.5 text-sm font-medium transition-all duration-300 rounded-full ${
                currentSection === link.section
                  ? 'text-teal-400 bg-teal-400/10'
                  : 'text-steel-400 hover:text-white hover:bg-steel-800/50'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA button */}
        <div className="hidden md:block">
          <a
            href="#cta"
            className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 rounded-full text-sm font-medium text-white transition-all duration-300 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40"
          >
            Get Quote
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center glass rounded-full"
          aria-label="Toggle menu"
        >
          <div className="w-5 h-4 relative flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-white transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-white transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-white transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 mt-2 mx-4 glass rounded-2xl overflow-hidden transition-all duration-500 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="p-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`px-4 py-3 rounded-xl transition-colors ${
                currentSection === link.section
                  ? 'bg-teal-600/20 text-teal-400'
                  : 'text-steel-300 hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-steel-800/30">
        <div
          className="h-full bg-gradient-to-r from-teal-500 via-cyan-400 to-teal-500 transition-all duration-100"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
    </nav>
  );
}
