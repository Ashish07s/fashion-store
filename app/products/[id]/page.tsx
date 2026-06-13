"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Product } from "@/types";
import { fetchShopifyProducts } from "@/lib/shopify";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowLeft, Check, ExternalLink } from "lucide-react";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchShopifyProducts().then((products) => {
      const found = products.find((p) => p.id === id);
      setProduct(found || null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-[3/4] bg-stone-100" />
          <div className="space-y-4 pt-8">
            <div className="h-6 bg-stone-100 rounded w-1/3" />
            <div className="h-10 bg-stone-100 rounded w-3/4" />
            <div className="h-6 bg-stone-100 rounded w-1/4" />
            <div className="h-24 bg-stone-100 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return notFound();

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back link */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <span className="absolute top-4 left-4 bg-white/90 text-stone-700 text-[10px] tracking-widest uppercase px-3 py-1.5">
              {product.category}
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <p className="text-xs tracking-[0.25em] uppercase text-stone-500 mb-3">
              {product.category}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-4">
              {product.title}
            </h1>
            <p className="text-2xl text-stone-700 mb-8">${product.price}</p>

            <p className="text-stone-600 leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm tracking-widest uppercase transition-colors ${
                  added
                    ? "bg-stone-600 text-white"
                    : "bg-stone-900 text-white hover:bg-stone-700"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </>
                )}
              </button>

              {product.shopifyUrl && product.shopifyUrl !== "#" && (
                <a
                  href={product.shopifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-stone-300 text-stone-700 text-sm tracking-widest uppercase px-6 py-4 hover:border-stone-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Shop Now
                </a>
              )}
            </div>

            {/* Extras */}
            <div className="mt-10 pt-8 border-t border-stone-100 space-y-3">
              {[
                "Free shipping on orders over $200",
                "Free returns within 30 days",
                "Sustainably sourced materials",
              ].map((note) => (
                <p key={note} className="flex items-center gap-2 text-sm text-stone-500">
                  <Check className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
                  {note}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
