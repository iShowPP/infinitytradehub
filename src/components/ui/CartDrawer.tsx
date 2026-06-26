'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, setIsCartOpen, cart, updateCartQuantity, removeFromCart } = useApp();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 100;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const amountToFreeShipping = freeShippingThreshold - subtotal;
  const shippingPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm dark:bg-slate-950/60"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ translateX: '100%' }}
            animate={{ translateX: 0 }}
            exit={{ translateX: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="relative w-full max-w-md h-full bg-card border-l border-border shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-foreground" />
                <h2 className="text-lg font-bold text-foreground">Shopping Cart</h2>
                <span className="bg-slate-100 dark:bg-slate-800 text-xs px-2 py-0.5 rounded-full font-semibold text-foreground">
                  {cart.length}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-muted hover:text-foreground p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Meter */}
            <div className="bg-slate-50 dark:bg-slate-900/50 px-6 py-4 border-b border-border">
              {cart.length > 0 ? (
                <div>
                  <p className="text-xs text-muted font-medium mb-2">
                    {isFreeShipping ? (
                      <span className="text-success font-semibold">🎉 You have unlocked Free UK Express Delivery!</span>
                    ) : (
                      <>Spend <span className="font-bold text-foreground">£{amountToFreeShipping.toFixed(2)}</span> more to unlock free UK delivery</>
                    )}
                  </p>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-accent h-full rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${shippingPercent}%` }}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted text-center">Add premium items to qualify for free shipping.</p>
              )}
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="text-slate-300 dark:text-slate-700 mb-4" />
                  <p className="text-base font-semibold text-foreground mb-1">Your cart is empty</p>
                  <p className="text-sm text-muted mb-6">Explore our curated collections to find premium items.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg text-sm hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor || ''}-${item.selectedSize || ''}`}
                    className="flex gap-4 p-3 border border-border rounded-xl bg-card hover:shadow-sm transition-shadow relative group"
                  >
                    {/* Product Image */}
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex-shrink-0 relative">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="object-cover w-full h-full"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-semibold text-foreground truncate pr-6">
                          {item.product.name}
                        </h4>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {item.selectedColor && (
                            <span className="text-[10px] uppercase font-bold tracking-wider text-muted bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                              Color: {item.selectedColor}
                            </span>
                          )}
                          {item.selectedSize && (
                            <span className="text-[10px] uppercase font-bold tracking-wider text-muted bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                              Size: {item.selectedSize}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Controls and Price */}
                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-border rounded-md">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                            className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 text-muted hover:text-foreground transition-colors cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-2 text-xs font-semibold text-foreground">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                            className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 text-muted hover:text-foreground transition-colors cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="text-sm font-bold text-foreground">
                          £{(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      className="absolute top-3 right-3 text-muted hover:text-error p-1 rounded-full transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary (Sticky at bottom) */}
            {cart.length > 0 && (
              <div className="px-6 py-6 border-t border-border bg-card">
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <span className="text-sm font-bold text-foreground">£{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Shipping</span>
                    <span className="text-sm text-foreground">
                      {isFreeShipping ? <span className="text-success font-semibold">Free</span> : '£4.99'}
                    </span>
                  </div>
                  <div className="border-t border-border my-2 pt-2 flex items-center justify-between">
                    <span className="text-base font-bold text-foreground">Total</span>
                    <span className="text-base font-extrabold text-foreground">
                      £{(subtotal + (isFreeShipping ? 0 : 4.99)).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 active:scale-98 transition-all text-sm shadow-md"
                  >
                    Proceed to Checkout <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-3 border border-border hover:bg-slate-50 dark:hover:bg-slate-800 text-center font-medium rounded-xl text-xs text-foreground transition-colors"
                  >
                    View Shopping Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
