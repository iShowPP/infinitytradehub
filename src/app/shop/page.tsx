'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, X, Grid, List, ChevronDown, RefreshCw } from 'lucide-react';
import { products, CATEGORIES, Product } from '@/data/products';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { motion, AnimatePresence } from 'framer-motion';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [priceRange, setPriceRange] = useState<number>(500);
  const [minRating, setMinRating] = useState<number>(0);
  const [stockOnly, setStockOnly] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Mobile filter drawer state
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Sync with search params (e.g., category from home page hero/cards)
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    // Category match
    if (selectedCategory !== 'All Products' && product.category !== selectedCategory) {
      return false;
    }
    // Price match
    if (product.price > priceRange) {
      return false;
    }
    // Rating match
    if (product.rating < minRating) {
      return false;
    }
    // Stock match
    if (stockOnly && !product.inStock) {
      return false;
    }
    // Search query match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(q);
      const matchesCat = product.category.toLowerCase().includes(q);
      const matchesDesc = product.shortDescription.toLowerCase().includes(q);
      if (!matchesName && !matchesCat && !matchesDesc) {
        return false;
      }
    }
    return true;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'reviews':
        return b.reviewsCount - a.reviewsCount;
      case 'featured':
      default:
        // default static order
        return 0;
    }
  });

  const resetFilters = () => {
    setSelectedCategory('All Products');
    setPriceRange(500);
    setMinRating(0);
    setStockOnly(false);
    setSortOption('featured');
    setSearchQuery('');
    router.push('/shop');
  };

  const activeFiltersCount = 
    (selectedCategory !== 'All Products' ? 1 : 0) +
    (priceRange < 500 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (stockOnly ? 1 : 0) +
    (searchQuery !== '' ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Shop</span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-border pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">Shop Catalog</h1>
          <p className="text-sm text-muted mt-1">
            Displaying {sortedProducts.length} premium products matching your criteria.
          </p>
        </div>

        {/* Sort and Filters Row */}
        <div className="flex items-center gap-3">
          
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="lg:hidden flex items-center gap-1.5 px-4 py-2.5 border border-border rounded-lg text-sm text-foreground hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Filter size={16} /> Filters
            {activeFiltersCount > 0 && (
              <span className="bg-accent text-accent-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 border border-border rounded-lg px-3 py-2 bg-card relative">
            <span className="text-xs text-muted font-medium">Sort By:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-foreground font-semibold pr-4 cursor-pointer focus:ring-0"
            >
              <option value="featured">Featured Selections</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
              <option value="reviews">Most Reviewed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filter Panel (Desktop Only) */}
        <aside className="hidden lg:block space-y-8 bg-card border border-border rounded-2xl p-6 h-fit shadow-xs">
          
          {/* Category Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Categories</h3>
            <div className="flex flex-col gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Max Price</h3>
              <span className="text-xs font-bold text-accent">£{priceRange}</span>
            </div>
            <input
              type="range"
              min="20"
              max="500"
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-accent"
            />
            <div className="flex justify-between text-[10px] text-muted font-bold">
              <span>£20</span>
              <span>£500</span>
            </div>
          </div>

          {/* Ratings Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Minimum Rating</h3>
            <div className="flex flex-col gap-2">
              {[4.8, 4.7, 4.6, 0].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setMinRating(rate)}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium flex items-center justify-between cursor-pointer ${
                    minRating === rate
                      ? 'bg-slate-100 dark:bg-slate-800 text-accent font-bold'
                      : 'text-muted hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{rate === 0 ? 'All Ratings' : `${rate}★ & Above`}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Availability Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Availability</h3>
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer font-medium select-none">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(e) => setStockOnly(e.target.checked)}
                className="rounded border-border text-accent focus:ring-accent w-4 h-4 cursor-pointer"
              />
              In Stock Only
            </label>
          </div>

          {/* Reset button */}
          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-foreground font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw size={12} /> Reset Active Filters
            </button>
          )}
        </aside>

        {/* Product Grid Panel */}
        <section className="lg:col-span-3">
          
          {/* Active filter pills row */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-6 items-center">
              <span className="text-xs text-muted font-bold mr-1">Active filters:</span>
              {selectedCategory !== 'All Products' && (
                <span className="inline-flex items-center gap-1 text-xs bg-slate-100 dark:bg-slate-800 text-foreground px-2.5 py-1 rounded-md border border-border font-medium">
                  {selectedCategory}
                  <X size={12} className="cursor-pointer hover:text-error" onClick={() => setSelectedCategory('All Products')} />
                </span>
              )}
              {priceRange < 500 && (
                <span className="inline-flex items-center gap-1 text-xs bg-slate-100 dark:bg-slate-800 text-foreground px-2.5 py-1 rounded-md border border-border font-medium">
                  Under £{priceRange}
                  <X size={12} className="cursor-pointer hover:text-error" onClick={() => setPriceRange(500)} />
                </span>
              )}
              {minRating > 0 && (
                <span className="inline-flex items-center gap-1 text-xs bg-slate-100 dark:bg-slate-800 text-foreground px-2.5 py-1 rounded-md border border-border font-medium">
                  {minRating}★ & Up
                  <X size={12} className="cursor-pointer hover:text-error" onClick={() => setMinRating(0)} />
                </span>
              )}
              {stockOnly && (
                <span className="inline-flex items-center gap-1 text-xs bg-slate-100 dark:bg-slate-800 text-foreground px-2.5 py-1 rounded-md border border-border font-medium">
                  In Stock Only
                  <X size={12} className="cursor-pointer hover:text-error" onClick={() => setStockOnly(false)} />
                </span>
              )}
              {searchQuery !== '' && (
                <span className="inline-flex items-center gap-1 text-xs bg-slate-100 dark:bg-slate-800 text-foreground px-2.5 py-1 rounded-md border border-border font-medium">
                  Query: &ldquo;{searchQuery}&rdquo;
                  <X size={12} className="cursor-pointer hover:text-error" onClick={() => setSearchQuery('')} />
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-accent hover:underline font-bold ml-2 cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Search bar inside the catalog */}
          <div className="mb-6 relative w-full">
            <input
              type="text"
              placeholder="Search in this category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-muted hover:text-foreground cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Product Grid Render */}
          <ProductGrid products={sortedProducts} />
        </section>

      </div>

      {/* Mobile Filters Drawer Overlay */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden justify-start">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ translateX: '-100%' }}
              animate={{ translateX: 0 }}
              exit={{ translateX: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-full max-w-xs h-full bg-card border-r border-border shadow-xl p-6 flex flex-col justify-between z-10"
            >
              <div className="space-y-6 overflow-y-auto pr-2">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <h2 className="text-base font-bold text-foreground">Catalog Filters</h2>
                  <button onClick={() => setIsFilterDrawerOpen(false)} className="text-muted hover:text-foreground cursor-pointer">
                    <X size={20} />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Categories</h3>
                  <div className="flex flex-col gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-left text-sm py-1 px-2.5 rounded transition-colors font-medium cursor-pointer ${
                          selectedCategory === cat ? 'bg-primary text-primary-foreground font-semibold' : 'text-foreground'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-muted uppercase">Max Price</span>
                    <span className="font-bold text-accent">£{priceRange}</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="500"
                    step="10"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full cursor-pointer accent-accent"
                  />
                </div>

                {/* Rating */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Minimum Rating</h3>
                  <div className="flex flex-col gap-1">
                    {[4.8, 4.7, 4.6, 0].map((rate) => (
                      <button
                        key={rate}
                        onClick={() => setMinRating(rate)}
                        className={`text-left text-sm py-1.5 px-2.5 rounded transition-colors font-medium cursor-pointer ${
                          minRating === rate ? 'bg-slate-100 dark:bg-slate-800 text-accent font-bold' : 'text-foreground'
                        }`}
                      >
                        {rate === 0 ? 'All Ratings' : `${rate}★ & Above`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* In Stock */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={stockOnly}
                      onChange={(e) => setStockOnly(e.target.checked)}
                      className="rounded border-border text-accent focus:ring-accent"
                    />
                    In Stock Only
                  </label>
                </div>
              </div>

              {/* View/Clear actions */}
              <div className="border-t border-border pt-4 flex gap-2">
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="flex-1 py-3 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Apply Filters
                </button>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={() => {
                      resetFilters();
                      setIsFilterDrawerOpen(false);
                    }}
                    className="py-3 px-4 border border-border text-foreground font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import Link from 'next/link';

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-sm text-muted">Loading Store catalog...</p>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
