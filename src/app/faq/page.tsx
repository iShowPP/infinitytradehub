'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      category: 'Shipping & Delivery',
      question: 'Do you ship outside the United Kingdom?',
      answer: 'Currently, we focus primarily on the UK market to guarantee next-day express delivery pipelines. However, we do accept European and International orders. Shipping rates and times vary depending on the destination and are calculated at checkout.'
    },
    {
      category: 'Shipping & Delivery',
      question: 'How long will it take for my order to arrive?',
      answer: 'Standard shipping takes 2-3 working days. If you select Express Delivery at checkout before 2:00 PM, your order is dispatched the same day for next working day delivery via Royal Mail or DPD.'
    },
    {
      category: 'Shipping & Delivery',
      question: 'Can I track my delivery status online?',
      answer: 'Yes. Once your parcel leaves our London warehouse, we send you an email confirmation containing a unique courier tracking link. You can also view live tracking updates on our "Track Order" page.'
    },
    {
      category: 'Returns & Refunds',
      question: 'What is your returns policy?',
      answer: 'We operate a 30-day hassle-free returns policy. Items must be in their original packaging, unused, and in resaleable condition. Returns inside the UK are completely free; we provide a prepaid shipping label upon request.'
    },
    {
      category: 'Returns & Refunds',
      question: 'How long does it take to process my refund?',
      answer: 'Once we receive and inspect your returned item, we process your refund back to your original payment method within 5 working days. You will receive an automated email notification as soon as the transaction is processed.'
    },
    {
      category: 'Products & Warranty',
      question: 'Are your leather goods sustainably sourced?',
      answer: 'Absolutely. We only use leather certified by the Leather Working Group (LWG) with a gold rating. Our tannery processes utilize eco-tanned techniques that minimize chemical waste and water consumption.'
    },
    {
      category: 'Products & Warranty',
      question: 'Do you offer a warranty on the carbon wallet and suitcase?',
      answer: 'Yes! The Orbit Wallet and Apex Carry-On suitcase are backed by our Lifetime Durability Guarantee. This covers hardware defects, spring metal structural issues, and frame warping. It does not cover standard cosmetic wear.'
    },
    {
      category: 'Payments & Security',
      question: 'Is my credit card information secure?',
      answer: 'Yes, completely. We use secure socket layer (SSL) protection. All billing information is processed via PCI-DSS compliant checkout portals. We never store your credit card details on our local database.'
    }
  ];

  // Filtering faqs based on search query
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">FAQs</span>
      </div>

      <div className="max-w-2xl mb-12 space-y-4">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Find instant answers about delivery timelines, returns management, material specifications, and purchase security.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-xl mb-12">
        <input
          type="text"
          placeholder="Search for questions (e.g. shipping, returns, wallet)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-card border border-border rounded-xl px-4 py-3.5 pl-11 text-sm focus:outline-none focus:border-accent"
        />
        <Search className="absolute left-4 top-4 text-muted" size={18} />
      </div>

      {/* FAQs List Accordion */}
      <div className="max-w-3xl space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-border bg-card rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 dark:hover:border-slate-800 transition-colors"
              >
                {/* Header Accordion trigger */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-accent mb-1 block">
                      {faq.category}
                    </span>
                    <h3 className="text-base font-bold text-foreground leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <span className="text-muted">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>

                {/* Answer body with Framer Motion slide */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 text-sm text-muted leading-relaxed border-t border-border/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 border border-dashed border-border rounded-2xl">
            <HelpCircle size={36} className="text-slate-300 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-sm font-semibold text-foreground">No questions found matching &ldquo;{searchQuery}&rdquo;</p>
            <p className="text-xs text-muted mt-1">Try searching another query or contact our helpdesk.</p>
          </div>
        )}
      </div>

    </div>
  );
}
