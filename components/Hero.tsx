import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-stone-50">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80')",
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-stone-50 via-stone-50/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <p className="text-xs tracking-[0.3em] uppercase text-stone-500 mb-6">
            New Collection — 2025
          </p>

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-stone-900 leading-[1.05] mb-6">
            Dressed for
            <br />
            <em className="not-italic text-stone-500">every</em> moment.
          </h1>

          {/* Subhead */}
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-10 max-w-sm">
            Pieces that move with you — from the quiet morning to the long
            evening. Crafted to last.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-block bg-stone-900 text-white text-sm tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="inline-block border border-stone-400 text-stone-700 text-sm tracking-widest uppercase px-8 py-4 hover:border-stone-700 transition-colors"
            >
              Our Story
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-16 pt-8 border-t border-stone-200">
            {[
              { value: "200+", label: "Styles" },
              { value: "40+", label: "Designers" },
              { value: "Free", label: "Returns" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl text-stone-900">{stat.value}</p>
                <p className="text-xs tracking-wider uppercase text-stone-500 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
