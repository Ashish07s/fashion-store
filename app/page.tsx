import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { getMockProducts } from "@/lib/shopify";
import Link from "next/link";

export const metadata: Metadata = {
  title: "revalsys — Modern Fashion Store",
  description:
    "Discover our new collection. Thoughtfully crafted fashion pieces for the modern wardrobe.",
};

export default function HomePage() {
  const featured = getMockProducts().slice(0, 4);

  return (
    <>
      <Hero />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-2">
              Curated for you
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
              Featured pieces
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:block text-sm tracking-wider text-stone-500 uppercase border-b border-stone-300 pb-0.5 hover:text-stone-900 hover:border-stone-700 transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 sm:hidden text-center">
          <Link
            href="/products"
            className="text-sm tracking-wider uppercase border-b border-stone-400 pb-0.5 text-stone-600"
          >
            View all products
          </Link>
        </div>
      </section>

      {/* Editorial Banner */}
      <section
        className="relative py-32 text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-stone-900/60" aria-hidden="true" />
        <div className="relative z-10 max-w-xl mx-auto px-4">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-300 mb-4">
            The New Edit
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6">
            Timeless style,
            <br />
            modern sensibility.
          </h2>
          <Link
            href="/products"
            className="inline-block border border-white text-white text-sm tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-stone-900 transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      {/* Categories strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="font-serif text-3xl text-stone-900 mb-10">
          Shop by category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Dresses", "Jackets", "Knitwear", "Trousers"].map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${cat}`}
              className="group relative aspect-square overflow-hidden bg-stone-100"
            >
              <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-stone-900/30 transition-colors" />
              <div className="absolute bottom-4 left-4">
                <span className="text-sm tracking-wider uppercase text-white font-medium">
                  {cat}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
