'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CollectionsPage() {
  const collections = [
    {
      id: 'carry-goods',
      name: 'Carry Goods',
      count: '3 Products',
      description: 'Premium wallets, protective folders, and tactical cardholders made from top-grade aerospace carbon and full-grain LWG leather.',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
      href: '/shop?category=Carry%20Goods'
    },
    {
      id: 'workspace',
      name: 'Workspace Essentials',
      count: '1 Product',
      description: 'Sustainably sourced natural felt mats, magnetic desktop organization tracks, and modular accessories that structure your typing surface.',
      image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=800&auto=format&fit=crop&q=80',
      href: '/shop?category=Workspace%20Essentials'
    },
    {
      id: 'tech-accessories',
      name: 'Tech Accessories',
      count: '3 Products',
      description: 'MagSafe-compatible multi-device charging stands, high-fidelity active noise cancelling headphones, and sapphire-glass minimalist watches.',
      image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80',
      href: '/shop?category=Tech%20Accessories'
    },
    {
      id: 'travel-gear',
      name: 'Travel Gear',
      count: '1 Product',
      description: 'Anodized aluminum carry-on suitcases, water-resistant ballistic Cordura commuting backpacks, and luxury packing organizers built for global travel.',
      image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800&auto=format&fit=crop&q=80',
      href: '/shop?category=Travel%20Gear'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Collections</span>
      </div>

      {/* Intro */}
      <div className="max-w-2xl mb-16 space-y-4">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
          Curated Collections
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Discover our collections of minimalist gear, designed to bring structure, luxury, and durability to your daily workflow and travels.
        </p>
      </div>

      {/* Collections list (Alternate layout design for premium feel) */}
      <div className="space-y-12">
        {collections.map((col, idx) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className={`flex flex-col lg:flex-row items-center border border-border bg-card rounded-3xl overflow-hidden hover:shadow-md transition-shadow ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image Box */}
            <div className="w-full lg:w-1/2 aspect-[4/3] bg-slate-100 dark:bg-slate-900 overflow-hidden relative group">
              <img
                src={col.image}
                alt={col.name}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Info Box */}
            <div className="w-full lg:w-1/2 p-8 sm:p-12 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded">
                  {col.count}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">{col.name}</h2>
              <p className="text-sm text-muted leading-relaxed">{col.description}</p>
              
              <div className="pt-4">
                <Link
                  href={col.href}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Browse Collection <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
