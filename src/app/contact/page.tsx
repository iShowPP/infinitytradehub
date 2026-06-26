'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ContactPage() {
  const { addToast } = useApp();
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('support');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }
    
    // Simulate API submit
    setIsSubmitted(true);
    addToast('Your query was submitted successfully!', 'success');
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('support');
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Breadcrumbs */}
      <div className="text-xs text-muted mb-4">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">Contact</span>
      </div>

      <div className="max-w-2xl mb-16 space-y-4">
        <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
          Get in Touch
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Have an inquiry about catalog items, bulk order pricing, or shipping limits? Fill out the contact form below or reach our London desk directly.
        </p>
      </div>

      {/* Grid: Form and Contact Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <MessageSquare size={20} className="text-accent" /> Support Desk Coordinates
            </h2>
            <p className="text-xs text-muted leading-normal">
              Our response team operates during standard business hours, answering email queries in under 2 hours.
            </p>
          </div>

          <div className="space-y-4 text-sm text-muted">
            <div className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl">
              <MapPin className="text-accent flex-shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wider mb-1">London Office</h4>
                <p>Infinity Trade Hub Ltd.</p>
                <p>1 Canada Square, Canary Wharf</p>
                <p>London, E14 5AB, United Kingdom</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl">
              <Mail className="text-accent flex-shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wider mb-1">Email Queries</h4>
                <p className="hover:text-accent cursor-pointer">support@infinitytradehub.co.uk</p>
                <p className="hover:text-accent cursor-pointer">info@infinitytradehub.co.uk</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl">
              <Phone className="text-accent flex-shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wider mb-1">Call Centre</h4>
                <p>+44 (0) 20 7123 4567</p>
                <p className="text-xs opacity-75">Toll-free inside the United Kingdom</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl">
              <Clock className="text-accent flex-shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wider mb-1">Working Hours</h4>
                <p>Monday to Friday: 9:00 AM - 5:00 PM GMT</p>
                <p>Saturday & Sunday: Closed</p>
              </div>
            </div>
          </div>

        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          
          <div className="bg-card border border-border rounded-3xl p-8 shadow-xs">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950/40 rounded-full flex items-center justify-center mx-auto">
                  <Send className="text-accent" size={24} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-foreground">Message Dispatched!</h3>
                  <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed">
                    Thank you, {name}. Your ticket has been logged. An assistant will contact you at <span className="font-semibold text-foreground">{email}</span> within the next 2 hours.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-lg font-bold text-foreground">Submit a Support Ticket</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Your Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      placeholder="e.g. alex@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground uppercase tracking-wider">Select Query Department</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent cursor-pointer"
                  >
                    <option value="support">Customer Support (Returns & Tracking)</option>
                    <option value="sales">Corporate Sales & Bulk Purchases</option>
                    <option value="pr">PR, Marketing & Collaboration</option>
                    <option value="feedback">General Brand Feedback</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground uppercase tracking-wider">Message Details *</label>
                  <textarea
                    placeholder="Provide detailed description of your query..."
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full bg-background border border-border text-sm px-4 py-3 rounded-xl text-foreground focus:outline-none focus:border-accent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-98 transition-all shadow-md cursor-pointer"
                >
                  <Send size={16} /> Submit Support Request
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
