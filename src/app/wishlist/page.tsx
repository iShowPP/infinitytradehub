'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Wishlist</span>
      </div>

      <div className="max-w-2xl mb-12 space-y-4">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
          Your Wishlist
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Review saved products. Move items to your shopping cart or delete them at any time.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="border border-dashed border-border rounded-3xl py-20 text-center max-w-xl mx-auto">
          <Heart size={48} className="text-slate-300 dark:text-slate-700 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-foreground mb-1">Your wishlist is empty</h3>
          <p className="text-sm text-muted mb-6">Explore our catalog to save items you love.</p>
          <Link
            href="/shop"
            className="px-6 py-3 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:opacity-90 transition-opacity"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group"
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-slate-50 dark:bg-slate-900 overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-103"
                />
                
                {/* Remove button */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 p-2 rounded-full glass border border-border text-muted hover:text-error transition-colors cursor-pointer"
                  aria-label="Remove item"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-muted">
                    {product.category}
                  </span>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-bold text-base text-foreground mt-1 hover:text-accent transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-muted mt-1 leading-normal line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="font-extrabold text-base text-foreground">
                    £{product.price.toFixed(2)}
                  </span>

                  <button
                    onClick={() => {
                      if (product.inStock) {
                        addToCart(product, 1, product.variants[0]?.options[0]);
                      }
                    }}
                    disabled={!product.inStock}
                    className="px-4 py-2 bg-primary text-primary-foreground font-semibold text-xs rounded-lg flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ShoppingBag size={12} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
