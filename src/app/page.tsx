'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, Award, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { products } from '@/data/products';

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);
  const bestSellers = products.slice(3, 6);

  const categories = [
    {
      name: 'Carry Goods',
      description: 'Sleek protective folios and tactical cardholders.',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
      href: '/shop?category=Carry%20Goods'
    },
    {
      name: 'Workspace Essentials',
      description: 'Tactile wool felt mats and modular desk additions.',
      image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=600&auto=format&fit=crop&q=80',
      href: '/shop?category=Workspace%20Essentials'
    },
    {
      name: 'Tech Accessories',
      description: 'MagSafe stands and high-fidelity ANC studio audio.',
      image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=600&auto=format&fit=crop&q=80',
      href: '/shop?category=Tech%20Accessories'
    }
  ];

  const testimonials = [
    {
      quote: "The craftsmanship is top-tier. My desk pad feels incredible, and shipping to London took less than 24 hours.",
      author: "Edward S.",
      role: "Design Lead",
      rating: 5
    },
    {
      quote: " Swapped my classic bulky leather fold for the Orbit Wallet. It is extremely sleek and robust. Lifetime warranty made it an easy choice.",
      author: "Charlotte R.",
      role: "Creative Director",
      rating: 5
    },
    {
      quote: "Outstanding customer service. They answered my query about luggage dimensions in 10 minutes. The suitcase is spectacular.",
      author: "Liam M.",
      role: "Digital Nomad",
      rating: 5
    }
  ];

  const features = [
    {
      icon: <Truck size={24} className="text-accent" />,
      title: "Fast UK Express Shipping",
      description: "Dispatched from our London warehouse. Free delivery for purchases over £100."
    },
    {
      icon: <ShieldCheck size={24} className="text-accent" />,
      title: "Secure Encrypted Checkout",
      description: "Industry-standard SSL protection ensures your billing information is completely private."
    },
    {
      icon: <Award size={24} className="text-accent" />,
      title: "Uncompromising Quality",
      description: "Made from aerospace aluminum, LWG leather, and natural wool. Made to last."
    },
    {
      icon: <RotateCcw size={24} className="text-accent" />,
      title: "30-Day Hassle-Free Returns",
      description: "Not completely satisfied? Return your unused items with prepaid postage labels."
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-slate-900 text-white overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        {/* Background Gradients */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -top-[30%] -left-[20%] w-[60%] aspect-square rounded-full bg-blue-600 blur-[150px]" />
          <div className="absolute -bottom-[20%] -right-[10%] w-[50%] aspect-square rounded-full bg-slate-800 blur-[130px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Text content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-700 bg-slate-800/50 text-xs font-semibold text-accent tracking-wide"
            >
              🚀 Modern UK Ecommerce Store
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white"
            >
              Quality Products.<br />
              <span className="text-slate-400">Infinite Possibilities.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed"
            >
              Elevate your daily flow with premium, minimalist workspace accessories and travel gear. Built for high performance, efficiency, and timeless design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                href="/shop"
                className="px-8 py-4 bg-accent hover:bg-blue-700 text-white font-bold rounded-xl transition-all duration-300 flex items-center gap-2 group shadow-lg shadow-blue-500/20 cursor-pointer"
              >
                Shop Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/collections"
                className="px-8 py-4 border border-slate-700 hover:bg-slate-800 text-white font-bold rounded-xl transition-all duration-300 cursor-pointer"
              >
                Explore Collections
              </Link>
            </motion.div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950"
            >
              <img
                src="https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=800&auto=format&fit=crop&q=80"
                alt="Infinity Trade Hub Studio Setup"
                className="w-full h-full object-cover opacity-90"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Badges Scrolling Loop */}
      <section className="bg-slate-50 dark:bg-slate-900/30 border-y border-border py-8 overflow-hidden select-none">
        <div className="flex w-full items-center">
          <div className="animate-marquee flex items-center gap-16 text-sm font-semibold tracking-wider text-muted uppercase">
            <span>⭐️ 4.9/5 rated by thousands</span>
            <span>🇬🇧 Next Day Delivery London</span>
            <span>🔒 Secured PCI-Compliant Payments</span>
            <span>📦 Sustainable Eco Packaging</span>
            <span>♻️ Premium Lifetime Guarantee</span>
            <span>⭐️ 4.9/5 rated by thousands</span>
            <span>🇬🇧 Next Day Delivery London</span>
            <span>🔒 Secured PCI-Compliant Payments</span>
            <span>📦 Sustainable Eco Packaging</span>
            <span>♻️ Premium Lifetime Guarantee</span>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold text-accent uppercase tracking-wider">Curated Collections</span>
            <h2 className="text-3xl font-extrabold text-foreground mt-1">Shop by Category</h2>
          </div>
          <Link href="/collections" className="text-sm font-semibold text-accent hover:underline flex items-center gap-1 mt-4 md:mt-0">
            View all categories <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-96 rounded-2xl overflow-hidden border border-border shadow-sm flex flex-col justify-end p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />
              </div>
              
              <div className="relative z-10 text-white space-y-2">
                <h3 className="text-xl font-bold">{cat.name}</h3>
                <p className="text-xs text-slate-300 leading-normal">{cat.description}</p>
                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-accent pt-2 group-hover:underline cursor-pointer"
                >
                  Explore products <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products / Best Sellers */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold text-accent uppercase tracking-wider">Top Selections</span>
            <h2 className="text-3xl font-extrabold text-foreground mt-1">Featured Best Sellers</h2>
            <p className="text-sm text-muted mt-2">
              Our highly rated, award-winning goods that defining modern minimalist aesthetics.
            </p>
          </div>

          <ProductGrid products={featuredProducts} />

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity cursor-pointer"
            >
              View Full Store Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold text-accent uppercase tracking-wider">Infinity Brand promise</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight">
              Crafting a Premium Shopping Experience
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              We believe in building meaningful relationships with our buyers. From structural design details to express delivery, we oversee every step of your shopping experience.
            </p>
            <div className="border-t border-border pt-6">
              <p className="font-bold text-foreground">Need help finding something?</p>
              <p className="text-sm text-muted mt-1">Our support staff is ready to help you round the clock.</p>
              <Link href="/contact" className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1 mt-3">
                Talk to support team <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="p-6 border border-border bg-card rounded-2xl shadow-xs space-y-3 hover:shadow-md transition-shadow"
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl w-fit">
                  {feat.icon}
                </div>
                <h3 className="font-bold text-base text-foreground">{feat.title}</h3>
                <p className="text-xs text-muted leading-normal">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold text-accent uppercase tracking-wider">Client Reviews</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Trusted By Professionals</h2>
            <p className="text-sm text-slate-400 mt-2">
              See what creators, developers, and remote workers have to say about Infinity Trade Hub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="p-8 bg-slate-800/50 border border-slate-800 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-0.5 text-amber-400 mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-200 italic leading-relaxed mb-6">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{test.author}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram lifestyle Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-accent uppercase tracking-wider">@InfinityTradeHub</span>
          <h2 className="text-2xl font-extrabold text-foreground mt-1">Design in the Wild</h2>
          <p className="text-sm text-muted mt-2">Tag us in your photos to get featured on our website.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=500&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1627124718515-47f9ff312750?w=500&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80'
          ].map((url, idx) => (
            <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-border group shadow-xs">
              <img
                src={url}
                alt="Lifestyle layout grid"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-bold font-mono">View on Instagram</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
