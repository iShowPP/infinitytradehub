'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { products, Product } from '@/data/products';
import { ReviewStars } from '@/components/ui/ReviewStars';
import { ProductCard } from '@/components/ui/ProductCard';
import { Heart, ShoppingBag, Truck, ShieldCheck, HelpCircle, Star, ArrowRight } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, recentlyViewed, addToRecentlyViewed, addToast } = useApp();

  const product = products.find((p) => p.id === id);

  // States
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'shipping' | 'reviews'>('desc');
  
  // Custom review states
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [productReviews, setProductReviews] = useState<any[]>([]);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      // Set defaults for variants
      product.variants.forEach((v) => {
        if (v.type === 'color') setSelectedColor(v.options[0]);
        if (v.type === 'size') setSelectedSize(v.options[0]);
      });
      // Add to recently viewed
      addToRecentlyViewed(product.id);
      // Load reviews
      setProductReviews(product.reviews);
    }
  }, [product, id, addToRecentlyViewed]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
        <h1 className="text-3xl font-extrabold text-foreground">Product Not Found</h1>
        <p className="text-sm text-muted">The product you are looking for does not exist or has been removed.</p>
        <Link href="/shop" className="inline-flex px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl text-sm">
          Return to Shop Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Handlers
  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor || undefined, selectedSize || undefined);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor || undefined, selectedSize || undefined);
    router.push('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) {
      addToast('Please fill in name and comment fields', 'error');
      return;
    }
    const submittedReview = {
      id: Math.random().toString(36).substring(2, 9),
      userName: newReviewName,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      title: newReviewTitle || 'Verified Customer Review',
      comment: newReviewComment,
      verified: true
    };
    setProductReviews([submittedReview, ...productReviews]);
    addToast('Review submitted successfully! Thank you.', 'success');
    setNewReviewName('');
    setNewReviewTitle('');
    setNewReviewComment('');
    setNewReviewRating(5);
  };

  // Recommendations filtering
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const recentlyViewedProducts = products
    .filter((p) => recentlyViewed.includes(p.id) && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-8">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-accent transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-muted">{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">{product.name}</span>
      </div>

      {/* Main product presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        
        {/* Gallery Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-square w-full bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-border relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="object-cover w-full h-full"
            />
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    selectedImage === img ? 'border-accent ring-2 ring-blue-500/10' : 'border-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info/Buy Details Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Category & Stars */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded">
              {product.category}
            </span>
            <div className="flex items-center gap-1.5">
              <ReviewStars rating={product.rating} />
              <span className="text-xs text-muted font-semibold">({productReviews.length} reviews)</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            {product.name}
          </h1>

          {/* Price row */}
          <div className="flex items-end gap-3 border-b border-border pb-6">
            <span className="text-2xl font-black text-foreground">
              £{product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-muted line-through">
                  £{product.originalPrice.toFixed(2)}
                </span>
                <span className="text-xs bg-red-500 text-white font-bold px-2 py-0.5 rounded">
                  Save {discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-muted leading-relaxed">
            {product.description}
          </p>

          {/* Variants Selectors */}
          {product.variants.map((v) => (
            <div key={v.name} className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Select {v.name}: <span className="text-muted lowercase">{v.type === 'color' ? selectedColor : selectedSize}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {v.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      if (v.type === 'color') setSelectedColor(opt);
                      if (v.type === 'size') setSelectedSize(opt);
                    }}
                    className={`px-4 py-2 border rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                      (v.type === 'color' ? selectedColor === opt : selectedSize === opt)
                        ? 'border-primary bg-primary text-primary-foreground font-bold shadow-sm'
                        : 'border-border text-foreground hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity Selector */}
          {product.inStock && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Quantity</h3>
              <div className="flex items-center border border-border rounded-xl w-fit bg-card">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-muted hover:text-foreground cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold text-foreground select-none">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-muted hover:text-foreground cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            {product.inStock ? (
              <>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-primary text-primary-foreground font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all shadow-md cursor-pointer"
                >
                  <ShoppingBag size={18} /> Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-4 bg-accent text-accent-foreground font-bold text-sm rounded-xl hover:opacity-90 active:scale-98 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  Buy It Now
                </button>
              </>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-muted font-bold text-sm rounded-xl cursor-not-allowed text-center"
              >
                Product Sold Out
              </button>
            )}
            
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-4 border border-border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer ${
                isWishlisted ? 'text-red-500' : 'text-muted'
              }`}
              aria-label="Add to Wishlist"
            >
              <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="border-t border-border pt-6 space-y-3.5">
            <div className="flex items-center gap-3 text-xs">
              <Truck size={18} className="text-accent" />
              <p className="text-muted">
                <span className="font-semibold text-foreground">Express UK Delivery:</span> Order within the next <span className="font-bold text-foreground">2 hours</span> for next-day dispatch.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <ShieldCheck size={18} className="text-success" />
              <p className="text-muted">
                <span className="font-semibold text-foreground">Warranty protection:</span> Complete satisfaction backed by our 30-day refund policy.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic Tabs Block */}
      <div className="border border-border bg-card rounded-2xl overflow-hidden mb-20 shadow-xs">
        {/* Navigation tabs */}
        <div className="flex border-b border-border bg-slate-50/50 dark:bg-slate-900/50 overflow-x-auto">
          {[
            { id: 'desc', label: 'Details' },
            { id: 'specs', label: 'Specifications' },
            { id: 'shipping', label: 'Shipping & Returns' },
            { id: 'reviews', label: `Reviews (${productReviews.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-accent text-accent bg-card font-extrabold'
                  : 'border-transparent text-muted hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-8 sm:p-10 min-h-[250px]">
          {activeTab === 'desc' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-foreground">Product Overview</h3>
              <p className="text-sm text-muted leading-relaxed">{product.description}</p>
              
              <h4 className="text-sm font-bold text-foreground pt-2">Key Features</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-accent">✓</span> {feat}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-foreground">Technical Specifications</h3>
              <div className="border border-border rounded-xl overflow-hidden max-w-xl">
                <table className="w-full text-left border-collapse text-sm">
                  <tbody>
                    {product.specs.map((s, idx) => (
                      <tr key={idx} className="border-b border-border last:border-none hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                        <td className="px-6 py-4 font-bold text-foreground bg-slate-50/30 dark:bg-slate-900/30 w-1/3 border-r border-border">
                          {s.label}
                        </td>
                        <td className="px-6 py-4 text-muted">
                          {s.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-6 text-sm text-muted leading-relaxed">
              <h3 className="text-lg font-bold text-foreground">Shipping Timelines & Return Guarantees</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="font-bold text-foreground text-sm flex items-center gap-1.5">🇬🇧 United Kingdom Deliveries</h4>
                  <ul className="space-y-2 list-disc pl-5">
                    <li><span className="font-semibold text-foreground">Standard Delivery (2-3 working days):</span> Free on orders above £100 (otherwise £4.99).</li>
                    <li><span className="font-semibold text-foreground">Express Next-Day Courier:</span> £7.99 (Free on orders above £150).</li>
                    <li>All orders are dispatched from our London warehouse with DPD or Royal Mail tracking.</li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-bold text-foreground text-sm flex items-center gap-1.5">📦 Returns & Replacement Policy</h4>
                  <ul className="space-y-2 list-disc pl-5">
                    <li>We offer a <span className="font-semibold text-foreground">30-day return policy</span> for any unused products in original packing.</li>
                    <li>Return postage is fully prepaid. Simply email our customer support to request a label.</li>
                    <li>Refunds are processed back to the payment provider within 5 working days of check-in.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-10">
              
              {/* Aggregated reviews grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-border pb-8">
                
                {/* Score */}
                <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border">
                  <h4 className="text-5xl font-black text-foreground">{product.rating.toFixed(1)}</h4>
                  <div className="my-2"><ReviewStars rating={product.rating} size={18} /></div>
                  <p className="text-xs text-muted font-bold uppercase tracking-wider">Product Rating</p>
                </div>
                
                {/* List review */}
                <div className="md:col-span-2 flex flex-col justify-center space-y-4">
                  <h4 className="font-bold text-foreground">Customer Satisfaction Guarantees</h4>
                  <p className="text-sm text-muted leading-relaxed">
                    Over 98% of customers review our shipping and product quality at 5 stars. All verified reviews are fetched from real order feedback.
                  </p>
                </div>
              </div>

              {/* Add review form */}
              <div className="bg-slate-50 dark:bg-slate-900/20 p-6 rounded-2xl border border-border">
                <h4 className="text-base font-bold text-foreground mb-4">Write a Product Review</h4>
                <form onSubmit={handleReviewSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Liam Smith"
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      className="w-full bg-card border border-border text-sm px-3 py-2.5 rounded-lg text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Review Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Excellent material!"
                      value={newReviewTitle}
                      onChange={(e) => setNewReviewTitle(e.target.value)}
                      className="w-full bg-card border border-border text-sm px-3 py-2.5 rounded-lg text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Your Review</label>
                    <textarea
                      placeholder="Write your review comments here..."
                      rows={3}
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      className="w-full bg-card border border-border text-sm px-3 py-2.5 rounded-lg text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-foreground uppercase tracking-wider">Score:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setNewReviewRating(star)}
                            className="text-amber-400 focus:outline-none cursor-pointer"
                          >
                            <Star size={16} fill={star <= newReviewRating ? 'currentColor' : 'none'} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:opacity-90 cursor-pointer"
                    >
                      Post Review
                    </button>
                  </div>
                </form>
              </div>

              {/* Review feedback list */}
              <div className="space-y-6 pt-4">
                <h4 className="text-base font-bold text-foreground">Verified Customer Reviews ({productReviews.length})</h4>
                <div className="space-y-6">
                  {productReviews.map((r, idx) => (
                    <div key={idx} className="border-b border-border pb-6 last:border-none last:pb-0">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <div className="flex items-center gap-2">
                          <ReviewStars rating={r.rating} size={14} />
                          <h5 className="font-bold text-sm text-foreground">{r.title}</h5>
                        </div>
                        <span className="text-xs text-muted">{r.date}</span>
                      </div>
                      <p className="text-sm text-muted leading-relaxed mb-2">
                        {r.comment}
                      </p>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-success uppercase">
                        <span>✓ Verified Purchase</span>
                        <span className="text-muted font-normal lowercase">by {r.userName}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mb-20">
          <h2 className="text-2xl font-extrabold text-foreground mb-8">Related Items</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products */}
      {recentlyViewedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-extrabold text-foreground mb-8">Recently Viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recentlyViewedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
