'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Heart, ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SearchModal } from '@/components/ui/SearchModal';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { cart, wishlist, setIsSearchOpen, setIsCartOpen, theme, toggleTheme } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    { label: 'Collections', path: '/collections' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
    { label: 'Track Order', path: '/track-order' }
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-xs py-2 px-4 text-center font-medium select-none z-40 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="flex-1 text-center">🚚 Free Express UK Delivery on orders over £100</p>
          <span className="hidden sm:inline text-[10px] opacity-75">Customer Support: info@infinitytradehub.co.uk</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'glass shadow-md py-4' 
            : pathname === '/' 
              ? 'bg-transparent py-5 border-b border-white/5 dark:border-slate-800/10' 
              : 'bg-background py-5 border-b border-border'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              className="text-accent stroke-current fill-none stroke-[2] transition-transform duration-500 group-hover:rotate-180"
            >
              <path d="M12 12c-2.5-2.5-4.5-2.5-5.5-1.5s-1 3.5 1.5 6 4.5 1 5.5.5c1-.5 3-2 5.5-.5s2.5 5 0 7.5-4.5 2.5-5.5 1.5" />
              <path d="M12 12c2.5 2.5 4.5 2.5 5.5 1.5s1-3.5-1.5-6-4.5-1-5.5-.5c-1 .5-3 2-5.5.5s-2.5-5 0-7.5 4.5-2.5 5.5-1.5" />
            </svg>
            <span className="font-extrabold text-lg tracking-tight text-foreground uppercase flex items-center gap-0.5">
              Infinity <span className="text-accent font-light lowercase">trade</span> Hub
            </span>
          </Link>

          {/* Navigation Menu (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-semibold tracking-wide transition-colors hover:text-accent ${
                  pathname === link.path 
                    ? 'text-accent border-b-2 border-accent pb-1' 
                    : isScrolled 
                      ? 'text-foreground' 
                      : pathname === '/'
                        ? 'text-slate-700 dark:text-slate-300' 
                        : 'text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icons Grid */}
          <div className="flex items-center gap-4">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-foreground hover:text-accent transition-colors cursor-pointer"
              aria-label="Search Store"
            >
              <Search size={20} />
            </button>

            {/* Dark Mode toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-foreground hover:text-accent transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="p-2 text-foreground hover:text-accent transition-colors relative"
              aria-label="View Wishlist"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-foreground hover:text-accent transition-colors relative cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {totalCartItems > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-accent transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden w-full bg-card border-t border-border absolute left-0 right-0 py-4 shadow-xl z-50 overflow-hidden"
            >
              <div className="flex flex-col px-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-base font-semibold py-2 transition-colors hover:text-accent ${
                      pathname === link.path ? 'text-accent border-l-2 border-accent pl-2' : 'text-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Globally mounted portals */}
      <SearchModal />
      <CartDrawer />
    </>
  );
};
