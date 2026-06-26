'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, ShieldCheck } from 'lucide-react';

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, addToast } = useApp();
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 100;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = isFreeShipping ? 0 : 4.99;
  
  const discountVal = subtotal * (discountPercent / 100);
  const orderTotal = subtotal + shippingFee - discountVal;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'INFINITY10') {
      setDiscountPercent(10);
      addToast('10% Promo discount code applied!', 'success');
      setPromoCode('');
    } else {
      addToast('Invalid promo code. Try "INFINITY10" for 10% off.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Cart</span>
      </div>

      <div className="max-w-2xl mb-12 space-y-4">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
          Shopping Cart
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Manage your selected workspace accessories and carry items. Review pricing breakdowns and proceed to secure checkout.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="border border-dashed border-border rounded-3xl py-20 text-center max-w-xl mx-auto">
          <ShoppingBag size={48} className="text-slate-300 dark:text-slate-700 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-foreground mb-1">Your cart is empty</h3>
          <p className="text-sm text-muted mb-6">You have no items inside your shopping cart.</p>
          <Link
            href="/shop"
            className="px-6 py-3 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:opacity-90 transition-opacity"
          >
            Start Shopping Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Items Row list */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Table Header (Hidden on Mobile) */}
            <div className="hidden sm:grid grid-cols-12 gap-4 border-b border-border pb-4 text-xs font-bold uppercase tracking-wider text-muted px-4">
              <div className="col-span-6">Product Details</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {/* Table Items */}
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedColor || ''}-${item.selectedSize || ''}`}
                className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-card border border-border p-4 rounded-2xl relative"
              >
                {/* Details Column */}
                <div className="col-span-6 flex gap-4">
                  <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden flex-shrink-0 relative">
                    <img src={item.product.images[0]} alt={item.product.name} className="object-cover w-full h-full" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground line-clamp-1 pr-6">{item.product.name}</h4>
                    <p className="text-xs text-muted mt-0.5">{item.product.category}</p>
                    <div className="flex gap-2 mt-1">
                      {item.selectedColor && (
                        <span className="text-[9px] uppercase font-bold text-muted bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                          Color: {item.selectedColor}
                        </span>
                      )}
                      {item.selectedSize && (
                        <span className="text-[9px] uppercase font-bold text-muted bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                          Size: {item.selectedSize}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Price Column */}
                <div className="col-span-2 text-left sm:text-center text-sm font-semibold text-foreground">
                  <span className="sm:hidden text-xs text-muted font-bold block mb-1">Unit Price</span>
                  £{item.product.price.toFixed(2)}
                </div>

                {/* Quantity Column */}
                <div className="col-span-2 flex justify-start sm:justify-center">
                  <div>
                    <span className="sm:hidden text-xs text-muted font-bold block mb-1">Quantity</span>
                    <div className="flex items-center border border-border rounded-md bg-card">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                        className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-muted hover:text-foreground cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2 text-xs font-semibold text-foreground">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                        className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-muted hover:text-foreground cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Total Column */}
                <div className="col-span-2 text-left sm:text-right text-sm font-bold text-foreground">
                  <span className="sm:hidden text-xs text-muted font-bold block mb-1">Total Price</span>
                  £{(item.product.price * item.quantity).toFixed(2)}
                </div>

                {/* Delete row */}
                <button
                  onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                  className="absolute top-4 right-4 text-muted hover:text-error p-1 rounded-full cursor-pointer transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Summary panel */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo code box */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Tag size={14} className="text-accent" /> Promo Discount Code
              </h4>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. INFINITY10"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-background border border-border text-xs px-3 py-2.5 rounded-lg text-foreground focus:outline-none focus:border-accent uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-primary text-primary-foreground font-semibold text-xs rounded-lg hover:opacity-90 cursor-pointer"
                >
                  Apply
                </button>
              </form>
              <span className="text-[10px] text-muted block">Use <span className="font-semibold text-foreground">INFINITY10</span> for a 10% demo discount.</span>
            </div>

            {/* Calculations Box */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-xs space-y-6">
              <h3 className="text-base font-bold text-foreground">Order Summary</h3>
              
              <div className="space-y-3 text-xs text-muted border-b border-border pb-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-bold text-foreground">£{subtotal.toFixed(2)}</span>
                </div>
                {discountVal > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Discount (Promo {discountPercent}%)</span>
                    <span className="font-bold">-£{discountVal.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>UK Mainland Delivery</span>
                  <span className="text-foreground font-medium">
                    {isFreeShipping ? <span className="text-success font-semibold">Free</span> : `£${shippingFee.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-base font-bold text-foreground">
                <span>Total Amount</span>
                <span className="text-lg font-black text-foreground">£{orderTotal.toFixed(2)}</span>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Link
                  href="/checkout"
                  className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all shadow-md shadow-slate-900/10 text-center"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
                <Link
                  href="/shop"
                  className="w-full py-3 border border-border text-center text-xs font-semibold text-foreground hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>

              {/* Guarantees */}
              <div className="flex items-center gap-2 text-[10px] font-bold text-success uppercase tracking-wide border-t border-border pt-4">
                <ShieldCheck size={16} /> Secured PCI-DSS Checkout Gateway
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
