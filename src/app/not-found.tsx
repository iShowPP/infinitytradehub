import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      
      {/* 404 Visual Indicator */}
      <div className="relative select-none">
        <h1 className="text-[120px] sm:text-[180px] font-black text-slate-100 dark:text-slate-900 leading-none tracking-tighter">
          404
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 24 24" width="48" height="48" className="text-accent stroke-current fill-none stroke-[1.5] animate-bounce">
            <path d="M12 12c-2.5-2.5-4.5-2.5-5.5-1.5s-1 3.5 1.5 6 4.5 1 5.5.5c1-.5 3-2 5.5-.5s2.5 5 0 7.5-4.5 2.5-5.5 1.5" />
            <path d="M12 12c2.5 2.5 4.5 2.5 5.5 1.5s1-3.5-1.5-6-4.5-1-5.5-.5c-1 .5-3 2-5.5.5s-2.5-5 0-7.5 4.5-2.5 5.5-1.5" />
          </svg>
        </div>
      </div>

      <div className="space-y-2 max-w-sm">
        <h2 className="text-2xl font-bold text-foreground">Possibilities Are Infinite.<br />This Page is Not.</h2>
        <p className="text-sm text-muted leading-relaxed">
          The link you followed may be broken or the page has been moved. Explore our catalog of carry items instead.
        </p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-4">
        <Link
          href="/shop"
          className="px-8 py-4 bg-primary text-primary-foreground font-semibold text-sm rounded-xl hover:opacity-90 active:scale-98 transition-all shadow-md"
        >
          Shop All Products
        </Link>
        <Link
          href="/"
          className="px-8 py-4 border border-border text-foreground font-semibold text-sm rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          Return Home
        </Link>
      </div>

    </div>
  );
}
