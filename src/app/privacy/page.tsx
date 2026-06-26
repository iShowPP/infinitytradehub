import React from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Privacy Policy</span>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-xs text-muted">Last Updated: June 26, 2026</p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-muted leading-relaxed space-y-6">
        <p>
          At Infinity Trade Hub, accessible from info@infinitytradehub.co.uk, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Infinity Trade Hub and how we use it.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">1. Information We Collect</h3>
        <p>
          We collect personal data you provide directly to us when opening an order, registering an account, subscribing to our email newsletters, or contacting customer support. This information may include your full name, email address, billing/shipping address, telephone number, and secure payment details.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">2. How We Use Your Information</h3>
        <p>
          We use the information we collect in various ways, including to:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide, operate, and maintain our website shopping catalog.</li>
          <li>Process, fulfill, and ship orders, including providing dispatch emails and tracking links.</li>
          <li>Understand and analyze how visitors interact with our ecommerce layouts.</li>
          <li>Develop new minimalist products, categories, features, and capabilities.</li>
          <li>Communicate with you for customer support, order updates, and marketing newsletters (which you can opt-out of at any time).</li>
        </ul>

        <h3 className="text-lg font-bold text-foreground pt-4">3. Log Files and Web Cookies</h3>
        <p>
          Infinity Trade Hub follows a standard procedure of using log files and web cookies. Cookies are used to store information including visitors preferences, shopping cart state, and the pages on the website that the visitor accessed. The information is used to optimize the users experience by customizing our web page content.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">4. Compliance and Legal Coordinates</h3>
        <p>
          All collected customer data is processed in full compliance with UK GDPR and Data Protection Act regulations. We do not sell or lease customer information to third-party brokers.
        </p>

        <h3 className="text-lg font-bold text-foreground pt-4">5. Contact Support</h3>
        <p>
          If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact our data officer at support@infinitytradehub.co.uk.
        </p>
      </div>
    </div>
  );
}
