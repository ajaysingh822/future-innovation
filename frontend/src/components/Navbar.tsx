import React, { useEffect, useState } from 'react';

import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from "react-router-dom";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(2,6,23,0.08)] py-3' : 'bg-transparent py-5'}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg ring-2 ring-white/80 sm:h-20 sm:w-20 lg:h-24 lg:w-24">
  <img
    src="/images/logo.png"
    alt="Future Innovation Training & Placement Services"
    className="h-full w-full rounded-full object-cover"
  />
</div>

          <div className="flex flex-col justify-center">
  <h1
    className={`text-lg font-bold leading-none transition-colors duration-300 sm:text-xl ${
      isScrolled ? "text-[#081B33]" : "text-white"
    }`}
  >
    Future Innovation
  </h1>

  <span
    className={`mt-1 text-xs font-medium tracking-wide transition-colors duration-300 sm:text-sm ${
      isScrolled ? "text-slate-600" : "text-slate-300"
    }`}
  >
    Training & Placement Services
  </span>
</div>

        </div>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-700 lg:flex">
    <a
  href="#home"
  className={`transition-all duration-300 ${
    isScrolled
      ? "text-slate-700 hover:text-[#2563EB]"
      : "text-white hover:text-[#60A5FA]"
  }`}
>
  Home
</a>

<a
  href="/jobs"
  className={`transition-all duration-300 ${
    isScrolled
      ? "text-slate-700 hover:text-[#2563EB]"
      : "text-white hover:text-[#60A5FA]"
  }`}
>
  Jobs
</a>

<a
  href="#services"
  className={`transition-all duration-300 ${
    isScrolled
      ? "text-slate-700 hover:text-[#2563EB]"
      : "text-white hover:text-[#60A5FA]"
  }`}
>
  Services
</a>

<a
  href="#contact"
  className={`transition-all duration-300 ${
    isScrolled
      ? "text-slate-700 hover:text-[#2563EB]"
      : "text-white hover:text-[#60A5FA]"
  }`}
>
  Contact
</a>
<Link
  to="/terms-and-conditions"
  className={`transition-all duration-300 ${
    isScrolled
      ? "text-slate-700 hover:text-[#2563EB]"
      : "text-white hover:text-[#60A5FA]"
  }`}
>
  Terms & Conditions
</Link>
        </nav>

        <button
          className="rounded-full border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute left-0 right-0 top-full overflow-hidden border-t border-slate-100 bg-white/95 shadow-xl lg:hidden backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 p-4">
              <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl p-3 font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#2563EB]">
                Home
              </a>
              <a href="/jobs" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl p-3 font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#2563EB]">
                Jobs
              </a>
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl p-3 font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#2563EB]">
                Services
              </a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl p-3 font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#2563EB]">
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}