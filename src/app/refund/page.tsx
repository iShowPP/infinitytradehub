import React from 'react';
import Link from 'next/link';

export default function RefundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Refund Policy</span>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight sm:text-4xl">
          Refund & Returns Policy
        </h1>
        <p className="text-xs text-muted">Last Updated: June 26, 2026</p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-muted leading-relaxed space-y-6">
        <p>
          We want you to be completely satisfied with your purchase. At Infinity Trade Hub, we offer a straightforward, hassle-free returns policy.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">1. 30-Day Money-Back Guarantee</h3>
        <p>
          You have <span className="font-bold text-foreground">30 calendar days</span> from the date you receive your parcel to request a return. To be eligible for a full refund, items must be:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Unused, clean, and in the same physical condition as received.</li>
          <li>Packed in their original product packaging with all accompanying components.</li>
          <li>Accompanied by proof of purchase (Order ID reference).</li>
        </ul>

        <h3 className="text-lg font-bold text-foreground pt-4">2. Free Prepaid Returns (UK Only)</h3>
        <p>
          For all orders delivered inside the United Kingdom, we provide free return postage. Simply email support@infinitytradehub.co.uk with your Order ID to request a prepaid Royal Mail or DPD return label. Print the label, attach it to your parcel, and drop it at any local Post Office or courier branch.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">3. Damaged or Faulty Items</h3>
        <p>
          If your item arrives damaged, or fails structurally under normal usage, please contact our support desk immediately. Products covered under our Lifetime Durability Guarantee (e.g. Orbit Wallet, Apex Suitcase) will be repaired or replaced free of charge.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">4. Processing Refunds</h3>
        <p>
          Once your returned package is received and checked at our London warehouse, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original credit card or payment method within 5 working days.
        </p>
      </div>
    </div>
  );
}
