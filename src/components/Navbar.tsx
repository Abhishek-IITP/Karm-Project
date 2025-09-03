"use client"
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMenuOpen && !target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/aboutus' },
    { name: 'Services', href: '/service' },
    { name: 'Our Clients', href: '/ourClient' }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0  transition-all duration-300 z-999 ${
          isScrolled 
            ? 'bg-[#122315]/95 backdrop-blur-md shadow-lg border-b border-green-400/20' 
            : 'bg-[#122315]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0 z-50">
              <div 
                className="font-bold text-xl sm:text-2xl lg:text-3xl tracking-tight text-white hover:text-green-400 transition-colors duration-300 cursor-pointer"
                style={{ fontFamily: 'Graphik, Arial, sans-serif' }}
              >
                karm
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <ul className="flex items-center gap-2 xl:gap-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href}
                      className="relative px-4 py-2 text-white hover:text-green-400 transition-all duration-300 group text-base xl:text-lg font-medium"
                    >
                      {item.name}
                      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-green-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block">
              <a 
                href="#work"
                className="group relative overflow-hidden border-2 border-green-400 px-6 py-2.5 rounded-full text-white hover:text-black transition-all duration-300 font-medium text-base xl:text-lg"
              >
                <span className="relative z-10">Work with Us</span>
                <div className="absolute inset-0 bg-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative z-50 inline-flex items-center justify-center p-2 rounded-lg text-white hover:text-green-400 hover:bg-green-400/10 transition-all duration-300"
                aria-expanded="false"
                aria-label="Toggle navigation menu"
              >
                <div className="relative w-6 h-6">
                  <Menu 
                    className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                      isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
                    }`} 
                  />
                  <X 
                    className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                      isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
                    }`} 
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 ${
            isMenuOpen 
              ? 'opacity-100 pointer-events-auto' 
              : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-[#0d1a10] shadow-2xl transform transition-all duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between p-6 border-b border-green-400/20">
              <div 
                className="font-bold text-2xl tracking-tight text-white"
                style={{ fontFamily: 'Graphik, Arial, sans-serif' }}
              >
                karm
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg text-white hover:text-green-400 hover:bg-green-400/10 transition-all duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <div className="flex-1 overflow-y-auto py-6">
              <ul className="space-y-2 px-6">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="group flex items-center justify-between w-full px-4 py-3 text-white hover:text-green-400 hover:bg-green-400/10 rounded-lg transition-all duration-200 text-lg font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile CTA Button */}
            <div className="p-6 border-t border-green-400/20">
              <a
                href="#work"
                className="group relative overflow-hidden block w-full text-center border-2 border-green-400 px-6 py-3 rounded-full text-white hover:text-black transition-all duration-300 font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10">Work with Us</span>
                <div className="absolute inset-0 bg-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
};

export default Navbar;