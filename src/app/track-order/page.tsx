'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Package, Search, Truck, CheckCircle2, Clock, MapPin, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function TrackOrderPage() {
  const { addToast } = useApp();
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !email) {
      addToast('Please enter both Order ID and Email.', 'error');
      return;
    }

    setIsLoading(true);
    // Simulate API fetch delay
    setTimeout(() => {
      setIsLoading(false);
      setIsTracking(true);
      addToast('Order details fetched successfully', 'success');
    }, 800);
  };

  const loadDemo = () => {
    setOrderId('ITH-883492');
    setEmail('buyer@example.co.uk');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsTracking(true);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Track Order</span>
      </div>

      <div className="max-w-2xl mb-12 space-y-4">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
          Track Delivery Status
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Input your 6-digit Order ID and billing email address to view shipping progress, expected arrival, and carrier details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Input Form Box */}
        <div className="lg:col-span-5">
          <div className="bg-card border border-border rounded-3xl p-8 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Search size={18} className="text-accent" /> Track Package Details
            </h3>

            <form onSubmit={handleTrackSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground uppercase tracking-wider">Order ID Number</label>
                <input
                  type="text"
                  placeholder="e.g. ITH-883492"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground uppercase tracking-wider">Billing Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. buyer@example.co.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? 'Fetching status...' : 'Track Delivery Status'}
              </button>
            </form>

            <div className="border-t border-border pt-4 text-center">
              <span className="text-xs text-muted block mb-3">Want to test the shipping UI instantly?</span>
              <button
                onClick={loadDemo}
                className="px-4 py-2 border border-border hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold rounded-lg text-foreground transition-colors cursor-pointer"
              >
                Use Mock Demo Order
              </button>
            </div>
          </div>
        </div>

        {/* Timeline Result Panel */}
        <div className="lg:col-span-7">
          {isTracking ? (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-xs space-y-8">
              
              {/* Order Info Summary */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-6 gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted">Tracking Reference</span>
                  <h4 className="text-xl font-bold text-foreground">{orderId}</h4>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted">Estimated Delivery</span>
                  <h4 className="text-sm font-bold text-success flex items-center gap-1 sm:justify-end">
                    <Clock size={14} /> Tomorrow by 1:00 PM
                  </h4>
                </div>
              </div>

              {/* Carrier Details Card */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-border grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-muted font-semibold uppercase tracking-wider text-[10px] mb-0.5">Courier Carrier</p>
                  <p className="font-bold text-foreground">Royal Mail Tracked 24</p>
                </div>
                <div>
                  <p className="text-muted font-semibold uppercase tracking-wider text-[10px] mb-0.5">Tracking Number</p>
                  <p className="font-bold text-accent hover:underline cursor-pointer">GB8834921021RM</p>
                </div>
                <div>
                  <p className="text-muted font-semibold uppercase tracking-wider text-[10px] mb-0.5">Destination</p>
                  <p className="font-bold text-foreground">Manchester, UK</p>
                </div>
              </div>

              {/* Timeline Graphic */}
              <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                
                {/* Stage 1 */}
                <div className="relative">
                  <span className="absolute -left-8.5 top-0.5 bg-success text-white w-5.5 h-5.5 rounded-full flex items-center justify-center border-4 border-card">
                    <CheckCircle2 size={12} className="fill-current text-white stroke-none" />
                  </span>
                  <h5 className="font-bold text-sm text-foreground">Order Placed & Confirmed</h5>
                  <p className="text-xs text-muted mt-0.5">June 25, 2026 - 10:15 AM</p>
                  <p className="text-xs text-muted mt-1">Payment processed successfully and order inventory secured.</p>
                </div>

                {/* Stage 2 */}
                <div className="relative">
                  <span className="absolute -left-8.5 top-0.5 bg-success text-white w-5.5 h-5.5 rounded-full flex items-center justify-center border-4 border-card">
                    <CheckCircle2 size={12} className="fill-current text-white stroke-none" />
                  </span>
                  <h5 className="font-bold text-sm text-foreground">Packed & Dispatched</h5>
                  <p className="text-xs text-muted mt-0.5">June 25, 2026 - 2:30 PM</p>
                  <p className="text-xs text-muted mt-1">Order packed with sustainable materials at London Depot 4 and collected by Royal Mail courier.</p>
                </div>

                {/* Stage 3 (Active) */}
                <div className="relative">
                  <span className="absolute -left-8.5 top-0.5 bg-accent text-white w-5.5 h-5.5 rounded-full flex items-center justify-center border-4 border-card ring-4 ring-blue-500/10">
                    <Truck size={10} className="fill-current text-white" />
                  </span>
                  <h5 className="font-bold text-sm text-accent">In Transit - Sorting Hub</h5>
                  <p className="text-xs text-muted mt-0.5">June 26, 2026 - 4:45 AM</p>
                  <p className="text-xs text-muted mt-1 font-medium">Parcel checked in at North West England Sorting Center. In transit to local delivery office.</p>
                </div>

                {/* Stage 4 (Pending) */}
                <div className="relative opacity-50">
                  <span className="absolute -left-8.5 top-0.5 bg-slate-200 dark:bg-slate-800 text-muted w-5.5 h-5.5 rounded-full flex items-center justify-center border-4 border-card">
                    <Package size={10} />
                  </span>
                  <h5 className="font-bold text-sm text-foreground">Out for Delivery</h5>
                  <p className="text-xs text-muted mt-0.5">Expected Tomorrow</p>
                  <p className="text-xs text-muted mt-1">Courier assignment will update once parcel departs local delivery base.</p>
                </div>

              </div>

            </div>
          ) : (
            <div className="h-full border border-dashed border-border rounded-3xl flex flex-col items-center justify-center text-center p-12">
              <Package size={48} className="text-slate-300 dark:text-slate-700 mb-4" />
              <h4 className="text-base font-semibold text-foreground mb-1">Awaiting Coordinates</h4>
              <p className="text-sm text-muted max-w-xs leading-normal">
                Submit an Order ID on the left panel to populate delivery tracks.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
