'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { products } from '@/data/products';
import Link from 'next/link';
import Image from 'next/image';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  const filteredProducts = query.trim() === '' 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
      );

  const trendingTerms = ['Wallet', 'Backpack', 'Desk Pad', 'Suitcase'];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm dark:bg-slate-950/60"
          />

          {/* Modal content */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
              <Search className="text-muted" size={20} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search products, categories, features..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-foreground text-base placeholder-muted focus:ring-0"
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-muted hover:text-foreground p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Results / Suggestions Body */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {query.trim() === '' ? (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-4 flex items-center gap-1.5">
                    <TrendingUp size={14} /> Trending Searches
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {trendingTerms.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-4 py-2 text-sm rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors text-foreground cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                    Featured Quick Links
                  </h3>
                  <ul className="space-y-2">
                    {products.slice(0, 3).map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                        >
                          <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                            {product.name}
                          </span>
                          <span className="text-xs text-muted">In {product.category}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  {filteredProducts.length > 0 ? (
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Search Results ({filteredProducts.length})
                      </h3>
                      <div className="space-y-3">
                        {filteredProducts.map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="flex items-center gap-4 p-3 border border-border hover:border-accent rounded-xl hover:shadow-sm transition-all group"
                          >
                            <div className="relative w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="object-cover w-full h-full"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-foreground truncate group-hover:text-accent transition-colors">
                                {product.name}
                              </h4>
                              <p className="text-xs text-muted truncate">{product.shortDescription}</p>
                            </div>
                            <div className="text-right">
                              <span className="text-sm font-bold text-foreground">
                                £{product.price.toFixed(2)}
                              </span>
                              {product.originalPrice && (
                                <p className="text-xs text-muted line-through">
                                  £{product.originalPrice.toFixed(2)}
                                </p>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center">
                      <p className="text-muted text-sm mb-2">No results found for &ldquo;{query}&rdquo;</p>
                      <p className="text-xs text-muted">Try searching with a different term or category.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
