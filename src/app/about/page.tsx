'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Compass, Eye, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const values = [
    {
      icon: <Compass size={24} className="text-accent" />,
      title: "Functional Direction",
      desc: "Every product we curate is measured against utility. If a feature does not add to daily productivity or ease of travel, we eliminate it."
    },
    {
      icon: <Award size={24} className="text-accent" />,
      title: "Honest Materiality",
      desc: "We prioritize genuine aerospace carbon, anodized aluminum, vegetable tanned leather, and sustainable cork. No cheap fillers or fake stock."
    },
    {
      icon: <ShieldCheck size={24} className="text-accent" />,
      title: "Exceptional Service",
      desc: "Based in London, we operate a local service line with real human advisors, shipping products with tracked express couriers nationwide."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">About Us</span>
      </div>

      {/* Intro Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded w-fit block">
            Our Story & Heritage
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Infinite Standards.<br />
            Timeless Design.
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            Infinity Trade Hub was founded in London with a single, clear objective: to challenge the culture of cheap disposability by introducing premium, durable, and highly functional workspace and carry goods.
          </p>
          <p className="text-sm text-muted leading-relaxed">
            We work closely with structural designers and artisanal workshops to source products that blend seamlessly into the life of modern creators. Whether you are typing from a home office or boarding a flight to Tokyo, our catalog is engineered to support your journey.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-border bg-slate-100 dark:bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1585807914835-c3c2f16ef06c?w=800&auto=format&fit=crop&q=80"
              alt="Design philosophy folio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <section className="py-16 border-y border-border mb-20 bg-slate-50/50 dark:bg-slate-900/10 rounded-3xl px-8 sm:px-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-wider">Infinity Philosophy</span>
          <h2 className="text-3xl font-extrabold text-foreground mt-1">Our Guiding Core Values</h2>
          <p className="text-sm text-muted mt-2">
            These guidelines dictate how we curate products and treat our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="p-6 border border-border bg-card rounded-2xl shadow-xs space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl w-fit">
                {v.icon}
              </div>
              <h3 className="font-bold text-lg text-foreground">{v.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Team/Process section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 order-last lg:order-first">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-border bg-slate-100 dark:bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1632292224971-0d45778bd364?w=800&auto=format&fit=crop&q=80"
              alt="Merino desk pad crafting process"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded w-fit block">
            Craftsmanship Promise
          </span>
          <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
            How We Curate Our Selections
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Every product addition goes through a rigorous testing cycle in our London studio. We check structural resilience, drop resistance, finish durability, and ergonomic safety over a period of weeks before it joins our catalog.
          </p>
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="text-accent text-sm font-bold mt-0.5">01/</span>
              <div>
                <h4 className="font-bold text-sm text-foreground">Sourcing Raw Materials</h4>
                <p className="text-xs text-muted">We collaborate with raw material suppliers to ensure leather is certified by the Leather Working Group (LWG) and cork is sustainably harvested.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent text-sm font-bold mt-0.5">02/</span>
              <div>
                <h4 className="font-bold text-sm text-foreground">Precision CNC Machining</h4>
                <p className="text-xs text-muted">Metal casings and card plates undergo CNC milling and deep anodizing to protect against surface scratches and metal degradation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
