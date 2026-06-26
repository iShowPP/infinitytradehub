import React from 'react';
import Link from 'next/link';

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Shipping Policy</span>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight sm:text-4xl">
          Shipping & Delivery Policy
        </h1>
        <p className="text-xs text-muted">Last Updated: June 26, 2026</p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-muted leading-relaxed space-y-6">
        <p>
          We aim to deliver premium products in perfect condition as quickly as possible. All orders are packed with sustainable materials and shipped from our London warehouse.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">1. Delivery Options & Costs</h3>
        <div className="border border-border rounded-xl overflow-hidden max-w-xl my-4 text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-border font-bold">
                <th className="px-4 py-3">Shipping Method</th>
                <th className="px-4 py-3">Timeframe</th>
                <th className="px-4 py-3">Fee</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="px-4 py-3 font-semibold">UK Standard Delivery</td>
                <td className="px-4 py-3">2-3 working days</td>
                <td className="px-4 py-3">£4.99 (Free over £100)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold">UK Express Delivery (DPD)</td>
                <td className="px-4 py-3">Next working day</td>
                <td className="px-4 py-3">£7.99 (Free over £150)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-bold text-foreground pt-4">2. Same-Day Dispatch Cut-off</h3>
        <p>
          Order before <span className="font-bold text-foreground">2:00 PM GMT (Monday - Friday)</span> to qualify for same-day dispatch. Orders placed after this threshold, or over weekends and Bank Holidays, will be processed and dispatched the next working day.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">3. Tracked Shipping Shipments</h3>
        <p>
          Once your package is collected by DPD or Royal Mail, you will receive an automated dispatch notification email containing a tracking reference. You can track your parcel delivery status directly on our website under the &ldquo;Track Order&rdquo; section or by checking the courier portal.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">4. Package Lost or Stolen</h3>
        <p>
          If your tracking shows your parcel as delivered but you have not received it, please contact our support team at support@infinitytradehub.co.uk within 48 hours. We will initiate a claims enquiry with the carrier to resolve it immediately.
        </p>
      </div>
    </div>
  );
}
