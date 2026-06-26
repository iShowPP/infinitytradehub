'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const { addToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === '') return;
    addToast('Thank you for subscribing to our newsletter!', 'success');
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" width="28" height="28" className="text-accent stroke-current fill-none stroke-[2]">
                <path d="M12 12c-2.5-2.5-4.5-2.5-5.5-1.5s-1 3.5 1.5 6 4.5 1 5.5.5c1-.5 3-2 5.5-.5s2.5 5 0 7.5-4.5 2.5-5.5 1.5" />
                <path d="M12 12c2.5 2.5 4.5 2.5 5.5 1.5s1-3.5-1.5-6-4.5-1-5.5-.5c-1 .5-3 2-5.5.5s-2.5-5 0-7.5 4.5-2.5 5.5-1.5" />
              </svg>
              <span className="font-extrabold text-lg tracking-tight text-white uppercase">
                Infinity <span className="text-accent font-light lowercase">trade</span> Hub
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              We curate premium, durable workspace essentials and travel accessories for digital nomads and minimalist creators worldwide. Built for efficiency, designed for luxury.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors p-2.5 rounded-full bg-slate-800 flex items-center justify-center" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors p-2.5 rounded-full bg-slate-800 flex items-center justify-center" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors p-2.5 rounded-full bg-slate-800 flex items-center justify-center" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-white transition-colors">Shop All Products</Link></li>
              <li><Link href="/collections" className="hover:text-white transition-colors">Curated Collections</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Our Brand</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Support</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQs & Help</Link></li>
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Order Status</Link></li>
              <li><Link href="/refund" className="hover:text-white transition-colors">Refund & Returns</Link></li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-slate-400 leading-normal">
              Subscribe to unlock early product drops and 10% off your initial order.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2 w-full mt-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-slate-800 border border-slate-700 text-xs px-3 py-2.5 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="bg-accent hover:opacity-90 text-white p-2.5 rounded-lg transition-opacity flex items-center justify-center cursor-pointer"
                aria-label="Submit subscription"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-slate-800 my-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Policy Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link>
            <Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>

          {/* Payment Badges */}
          <div className="flex items-center gap-3">
            {/* Visa */}
            <span className="text-[10px] tracking-widest font-extrabold text-slate-500 px-2 py-1 border border-slate-800 rounded bg-slate-950 uppercase select-none">Visa</span>
            {/* Mastercard */}
            <span className="text-[10px] tracking-widest font-extrabold text-slate-500 px-2 py-1 border border-slate-800 rounded bg-slate-950 uppercase select-none">MC</span>
            {/* Amex */}
            <span className="text-[10px] tracking-widest font-extrabold text-slate-500 px-2 py-1 border border-slate-800 rounded bg-slate-950 uppercase select-none">Amex</span>
            {/* PayPal */}
            <span className="text-[10px] tracking-widest font-extrabold text-slate-500 px-2 py-1 border border-slate-800 rounded bg-slate-950 uppercase select-none">PayPal</span>
            {/* Apple Pay */}
            <span className="text-[10px] tracking-widest font-extrabold text-slate-500 px-2 py-1 border border-slate-800 rounded bg-slate-950 uppercase select-none">ApplePay</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-slate-500 mt-4">
          <p>&copy; {currentYear} Infinity Trade Hub. All rights reserved. Registered in England & Wales.</p>
        </div>

      </div>
    </footer>
  );
};
