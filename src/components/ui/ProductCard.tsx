'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/data/products';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { ReviewStars } from './ReviewStars';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [isHovered, setIsHovered] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col w-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges and Wishlist overlay */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
        <div className="flex flex-col gap-1.5 pointer-events-auto">
          {discountPercent > 0 && (
            <span className="bg-red-500 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md shadow-sm">
              Save {discountPercent}%
            </span>
          )}
          {!product.inStock && (
            <span className="bg-slate-900/90 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md backdrop-blur-xs">
              Sold Out
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`pointer-events-auto p-2.5 rounded-full border border-border shadow-sm glass transition-colors cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 ${
            isWishlisted ? 'text-red-500' : 'text-muted hover:text-foreground'
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Image Gallery Link */}
      <Link href={`/product/${product.id}`} className="relative block aspect-square w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
        <img
          src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
        />

        {/* Quick Add Overlay on Hover (Desktop) */}
        {product.inStock && (
          <div className="absolute inset-x-4 bottom-4 z-10 flex gap-2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(product, 1, product.variants[0]?.options[0]);
              }}
              className="flex-1 bg-primary text-primary-foreground text-xs font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <ShoppingBag size={14} /> Quick Add
            </button>
            <Link
              href={`/product/${product.id}`}
              className="bg-secondary text-secondary-foreground border border-border p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer"
            >
              <Eye size={14} />
            </Link>
          </div>
        )}
      </Link>

      {/* Details Area */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-muted">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <ReviewStars rating={product.rating} size={12} />
              <span className="text-[10px] text-muted font-medium">({product.reviewsCount})</span>
            </div>
          </div>
          
          <Link href={`/product/${product.id}`}>
            <h3 className="font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-muted mt-1 leading-normal line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Pricing row */}
        <div className="flex items-end justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="text-base font-extrabold text-foreground">
              £{product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted line-through">
                £{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <span className="text-xs font-semibold text-accent group-hover:underline flex items-center gap-0.5">
            View Details &rarr;
          </span>
        </div>
      </div>
    </motion.div>
  );
};
