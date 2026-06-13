"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="group">
      <Link href={`/products/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 mb-4">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Category badge */}
          <span className="absolute top-3 left-3 bg-white/90 text-stone-700 text-[10px] tracking-widest uppercase px-2 py-1">
            {product.category}
          </span>
        </div>

        {/* Info */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-medium text-stone-900 group-hover:text-stone-600 transition-colors">
              {product.title}
            </h2>
            <p className="text-sm text-stone-500 mt-0.5">${product.price}</p>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.title} to cart`}
            className={`flex-shrink-0 p-2 transition-colors ${
              added
                ? "bg-stone-900 text-white"
                : "bg-stone-100 text-stone-700 hover:bg-stone-900 hover:text-white"
            }`}
          >
            {added ? (
              <Check className="w-4 h-4" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
          </button>
        </div>
      </Link>
    </article>
  );
}
