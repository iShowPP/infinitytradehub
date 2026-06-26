import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Terms & Conditions</span>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight sm:text-4xl">
          Terms & Conditions
        </h1>
        <p className="text-xs text-muted">Last Updated: June 26, 2026</p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-muted leading-relaxed space-y-6">
        <p>
          Welcome to Infinity Trade Hub. These terms and conditions outline the rules and regulations for the use of Infinity Trade Hub&apos;s Website, located at https://infinitytradehub.co.uk.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">1. Agreement to Terms</h3>
        <p>
          By accessing this website and purchasing products from our catalog, we assume you accept these terms and conditions. Do not continue to use Infinity Trade Hub if you do not agree to take all of the terms and conditions stated on this page.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">2. Intellectual Property Rights</h3>
        <p>
          Unless otherwise stated, Infinity Trade Hub and/or its licensors own the intellectual property rights for all material on Infinity Trade Hub. All intellectual property rights are reserved. You must not:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Republish material, text, images or layouts from Infinity Trade Hub.</li>
          <li>Sell, rent or sub-license material from Infinity Trade Hub.</li>
          <li>Reproduce, duplicate or copy material from our catalog for commercial resale.</li>
        </ul>

        <h3 className="text-lg font-bold text-foreground pt-4">3. Sales, Billing & Pricing Details</h3>
        <p>
          We reserve the right to refuse or cancel any orders. In the event that we make a change to or cancel an order, we will notify you by contacting the email and/or billing address/phone number provided at the time the order was made. Prices for our products are subject to change without notice.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">4. Governing Law</h3>
        <p>
          These Terms and Conditions and any separate agreements whereby we provide you services shall be governed by and construed in accordance with the laws of England and Wales.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">5. Contact Information</h3>
        <p>
          Questions about the Terms and Conditions should be sent to us at support@infinitytradehub.co.uk.
        </p>
      </div>
    </div>
  );
}
