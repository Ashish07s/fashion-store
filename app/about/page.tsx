"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { Check } from "lucide-react";

export default function AboutPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-stone-900 text-white py-28 px-4 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-4">Our Story</p>
        <h1 className="font-serif text-5xl sm:text-6xl mb-6">Dressed with intention.</h1>
        <p className="max-w-xl mx-auto text-stone-300 text-base leading-relaxed">
          revalsys was founded on the belief that great design doesn&apos;t shout. It endures.
          Every piece in our collection is chosen to move with you — through seasons, occasions, and years.
        </p>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="font-serif text-3xl text-stone-900 mb-14 text-center">What we stand for</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Craftsmanship",
              body: "We partner with ateliers across Europe and Japan who share our obsession with quality. Every seam, every stitch, every fabric choice is deliberate.",
            },
            {
              title: "Sustainability",
              body: "We use deadstock and certified organic fabrics wherever possible. Our packaging is 100% recycled and our supply chain is fully traceable.",
            },
            {
              title: "Longevity",
              body: "We make things to last. Not just in construction, but in design — pieces that won't feel dated in two years, because they were never chasing a trend.",
            },
          ].map((v) => (
            <div key={v.title} className="border-t-2 border-stone-200 pt-6">
              <h3 className="font-serif text-xl text-stone-900 mb-3">{v.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team quote */}
      <section
        className="py-28 px-4 relative overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-stone-900/65" />
        <blockquote className="relative z-10 max-w-2xl mx-auto text-center text-white">
          <p className="font-serif text-3xl sm:text-4xl leading-snug mb-6">
            &ldquo;Style is knowing who you are, what you want to say, and not giving a damn.&rdquo;
          </p>
          <cite className="text-stone-300 text-sm tracking-wider not-italic uppercase">
            — Gore Vidal
          </cite>
        </blockquote>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "2018", label: "Founded" },
            { value: "40+", label: "Designer partners" },
            { value: "200+", label: "Pieces per season" },
            { value: "60+", label: "Countries shipped" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-serif text-4xl text-stone-900 mb-2">{s.value}</p>
              <p className="text-xs tracking-widest uppercase text-stone-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-stone-50 py-24 px-4">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-2">Get in touch</p>
            <h2 className="font-serif text-4xl text-stone-900">Say hello</h2>
          </div>

          {submitted ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 bg-stone-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl text-stone-900 mb-2">Message sent</h3>
              <p className="text-stone-500 text-sm">We&apos;ll get back to you within 1–2 business days.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs tracking-wider uppercase text-stone-500 mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-200 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:border-stone-500 transition-colors bg-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs tracking-wider uppercase text-stone-500 mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-200 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:border-stone-500 transition-colors bg-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-xs tracking-wider uppercase text-stone-500 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-200 text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:border-stone-500 transition-colors bg-white resize-none"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-stone-900 text-white text-sm tracking-widest uppercase py-4 hover:bg-stone-700 disabled:opacity-60 transition-colors"
              >
                {loading ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
