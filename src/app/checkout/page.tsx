'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { CreditCard, Truck, CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, clearCart } = useApp();

  // Wizard Step State
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Address Inputs
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');
  const [phone, setPhone] = useState('');

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Payment Inputs
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  
  // Generated Order Ref
  const [orderRef, setOrderRef] = useState('');

  useEffect(() => {
    // Generate order reference on mount
    const num = Math.floor(100000 + Math.random() * 900000);
    setOrderRef(`ITH-${num}`);
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeStandard = subtotal >= 100;
  const shippingCost = shippingMethod === 'standard' 
    ? (isFreeStandard ? 0 : 4.99) 
    : 7.99;
  
  const orderTotal = subtotal + shippingCost;

  // Validation
  const validateStep1 = () => {
    if (!email || !firstName || !lastName || !address || !city || !postcode || !phone) {
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (cardNumber.length < 16 || !cardExpiry || cardCVC.length < 3) {
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3 && validateStep3()) {
      // Clear Cart on successful mock checkout
      clearCart();
      setStep(4);
    }
  };

  const handlePrevStep = () => {
    if (step > 1 && step < 4) {
      setStep((prev) => (prev - 1) as any);
    }
  };

  // Quick Demo Autofill
  const handleAutofill = () => {
    setEmail('buyer@example.co.uk');
    setFirstName('Arthur');
    setLastName('Pendragon');
    setAddress('10 Camelot Mews');
    setCity('London');
    setPostcode('W1A 1AA');
    setPhone('07700 900077');
    
    setCardNumber('4000123456789010');
    setCardExpiry('12/28');
    setCardCVC('999');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Checkout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Hand Wizard panel */}
        <div className="lg:col-span-8">
          
          {/* Header Progress Indicators */}
          {step < 4 && (
            <div className="flex items-center justify-between border-b border-border pb-6 mb-8 gap-4 overflow-x-auto">
              {[
                { s: 1, label: 'Shipping Info' },
                { s: 2, label: 'Delivery Method' },
                { s: 3, label: 'Secure Payment' }
              ].map((item) => (
                <div key={item.s} className="flex items-center gap-2 whitespace-nowrap text-xs sm:text-sm font-bold uppercase tracking-wider">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step === item.s 
                      ? 'bg-accent text-white ring-4 ring-blue-500/10' 
                      : step > item.s 
                        ? 'bg-success text-white' 
                        : 'bg-slate-100 dark:bg-slate-800 text-muted'
                  }`}>
                    {step > item.s ? '✓' : item.s}
                  </span>
                  <span className={step === item.s ? 'text-accent' : 'text-muted'}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Wizard Content */}
          <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-xs">
            
            {/* STEP 1: Address Details */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <h2 className="text-xl font-bold text-foreground">1. Shipping Coordinates</h2>
                  <button
                    onClick={handleAutofill}
                    className="px-3 py-1.5 border border-border hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-accent rounded-lg cursor-pointer transition-colors"
                  >
                    Quick Autofill Coordinates
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">First Name *</label>
                      <input
                        type="text"
                        placeholder="Arthur"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">Last Name *</label>
                      <input
                        type="text"
                        placeholder="Pendragon"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      placeholder="buyer@example.co.uk"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Delivery Address *</label>
                    <input
                      type="text"
                      placeholder="Street name and apartment/suite details"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">City/Town *</label>
                      <input
                        type="text"
                        placeholder="London"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">Postcode *</label>
                      <input
                        type="text"
                        placeholder="W1A 1AA"
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Mobile Phone Number *</label>
                    <input
                      type="text"
                      placeholder="07700 900077"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep1()}
                    className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    Select Delivery Method <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Shipping Options */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="border-b border-border pb-4">
                  <h2 className="text-xl font-bold text-foreground">2. Select Shipping Method</h2>
                </div>

                <div className="space-y-4">
                  {/* Standard Option */}
                  <label className="flex items-center justify-between p-5 border rounded-2xl cursor-pointer select-none bg-card hover:border-slate-400 transition-colors border-border">
                    <div className="flex gap-4 items-center">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'standard'}
                        onChange={() => setShippingMethod('standard')}
                        className="w-4 h-4 text-accent focus:ring-accent border-border cursor-pointer"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-foreground flex items-center gap-1.5">🇬🇧 Royal Mail Tracked 48</h4>
                        <p className="text-xs text-muted mt-0.5">Delivered in 2-3 working days. Full parcel tracking.</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-foreground">
                      {isFreeStandard ? <span className="text-success font-semibold">Free</span> : '£4.99'}
                    </span>
                  </label>

                  {/* Express Option */}
                  <label className="flex items-center justify-between p-5 border rounded-2xl cursor-pointer select-none bg-card hover:border-slate-400 transition-colors border-border">
                    <div className="flex gap-4 items-center">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'express'}
                        onChange={() => setShippingMethod('express')}
                        className="w-4 h-4 text-accent focus:ring-accent border-border cursor-pointer"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-foreground flex items-center gap-1.5">🚀 DPD Next-Day Premium Delivery</h4>
                        <p className="text-xs text-muted mt-0.5">Delivered next working day. SMS text updates and time-slot choice.</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-foreground">£7.99</span>
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handlePrevStep}
                    className="flex-1 py-4 border border-border text-foreground font-semibold text-sm rounded-xl flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={16} /> Shipping Details
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="flex-1 py-4 bg-primary text-primary-foreground font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all cursor-pointer"
                  >
                    Proceed to Payment <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment details */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="border-b border-border pb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-foreground">3. Secured PCI-DSS Payment</h2>
                  <span className="text-[10px] text-muted font-bold flex items-center gap-1">
                    <ShieldCheck size={14} className="text-success" /> SSL Protected
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Credit Card Number *</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4000 1234 5678 9010"
                        maxLength={16}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-background border border-border text-sm px-4 py-3 pl-11 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                      <CreditCard className="absolute left-4 top-3.5 text-muted" size={18} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">Expiry Date *</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">Security CVC Code *</label>
                      <input
                        type="text"
                        placeholder="123"
                        maxLength={3}
                        value={cardCVC}
                        onChange={(e) => setCardCVC(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-border text-xs text-muted leading-relaxed">
                    🚨 This is a mock payment form for validation demonstrating purposes. No real funds are transferred. Enter any mock values to complete the order.
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handlePrevStep}
                    className="flex-1 py-4 border border-border text-foreground font-semibold text-sm rounded-xl flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={16} /> Delivery Option
                  </button>
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep3()}
                    className="flex-1 py-4 bg-success text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    Pay & Complete Purchase £{orderTotal.toFixed(2)}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Checkout Success Screen */}
            {step === 4 && (
              <div className="text-center py-12 space-y-6">
                <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
                  <CheckCircle2 size={36} className="text-success" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-3xl font-extrabold text-foreground tracking-tight">Order Confirmed!</h2>
                  <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                    Thank you for your purchase, {firstName}. We are preparing your order. An email copy has been dispatched containing billing credentials.
                  </p>
                </div>

                {/* Details Summary Card */}
                <div className="max-w-md mx-auto p-6 bg-slate-50 dark:bg-slate-900/50 border border-border rounded-2xl text-left space-y-3 text-sm">
                  <div className="flex justify-between border-b border-border pb-3">
                    <span className="text-xs text-muted">Order ID Number</span>
                    <span className="font-bold text-foreground font-mono">{orderRef}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-3">
                    <span className="text-xs text-muted">Expected Delivery</span>
                    <span className="font-bold text-success">Tomorrow by 1:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-muted">Shipped Coordinate</span>
                    <span className="font-bold text-foreground truncate max-w-[200px]">
                      {address}, {city}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto pt-4">
                  <Link
                    href={`/track-order?orderId=${orderRef}&email=${email}`}
                    className="flex-1 py-3.5 bg-primary text-primary-foreground font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 hover:opacity-90"
                  >
                    Track Shipping Order
                  </Link>
                  <Link
                    href="/shop"
                    className="flex-1 py-3.5 border border-border text-foreground font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    Return to Catalog
                  </Link>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Hand Summary Drawer (Only shown during wizard stages) */}
        {step < 4 && (
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-card border border-border rounded-3xl p-6 shadow-xs space-y-6">
              <h3 className="text-base font-bold text-foreground">Purchase Bag</h3>
              
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 border-b border-border pb-6">
                {cart.length === 0 ? (
                  <p className="text-xs text-muted">Your shopping bag is empty.</p>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-center justify-between text-xs">
                      <div className="flex gap-3 items-center min-w-0">
                        <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-foreground truncate max-w-[120px]">{item.product.name}</h4>
                          <p className="text-[10px] text-muted">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-bold text-foreground">
                        £{(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Pricing Math */}
              <div className="space-y-3 text-xs text-muted border-b border-border pb-4">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-bold text-foreground">£{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery fee</span>
                  <span>
                    {shippingCost === 0 ? <span className="text-success font-semibold">Free</span> : `£${shippingCost.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm font-bold text-foreground">
                <span>Grand Total</span>
                <span className="text-base font-extrabold text-foreground">£{orderTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
