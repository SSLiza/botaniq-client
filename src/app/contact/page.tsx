"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-16 transition-colors duration-200">
      <div className="mx-auto max-w-4xl space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white tracking-tight">
            Get In Touch
          </h1>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Have questions about watering schedules, orders, or custom plant species requests? We are here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/80 p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-150">Customer Support</h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-green-600 dark:text-green-400">📧</span>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Email Us</span>
                    <span className="text-zinc-500">support@botaniq.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-green-600 dark:text-green-400">📞</span>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Call Center</span>
                    <span className="text-zinc-500">+1 (555) 321-7654</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-green-600 dark:text-green-400">⏰</span>
                  <div>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Business Hours</span>
                    <span className="text-zinc-500">Mon - Fri: 9:00 AM - 5:00 PM EST</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border border-zinc-150 dark:border-zinc-850 rounded-3xl bg-zinc-100/30 dark:bg-zinc-900/20 text-xs text-zinc-500 leading-relaxed">
              📍 **Office HQ**: 456 Greenhouse Lane, Portland, OR 97201
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/80 p-8 rounded-3xl shadow-md">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <span className="text-4xl">✉️</span>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Message Dispatched</h3>
                <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                  Thank you for reaching out. A botanist care expert will review your ticket and respond within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 transition cursor-pointer"
                >
                  Submit Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write details of your question here..."
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white font-bold text-sm rounded-lg cursor-pointer transition"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
