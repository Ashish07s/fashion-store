"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <ShoppingBag className="w-12 h-12 text-stone-300 mb-6" />
        <h1 className="font-serif text-3xl text-stone-900 mb-3">Your cart is empty</h1>
        <p className="text-stone-500 mb-8">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/products"
          className="bg-stone-900 text-white text-sm tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="font-serif text-4xl text-stone-900">Your Cart</h1>
            <p className="text-stone-500 mt-1">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-sm text-stone-400 hover:text-stone-700 transition-colors"
          >
            Clear all
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-5 pb-6 border-b border-stone-100"
              >
                {/* Image */}
                <Link
                  href={`/products/${item.id}`}
                  className="relative flex-shrink-0 w-24 h-32 bg-stone-100 overflow-hidden"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.id}`}
                        className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-stone-500 mt-0.5">
                        {item.category}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-stone-900 flex-shrink-0">
                      ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity + remove */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-stone-200">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-2 hover:bg-stone-50 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-2 hover:bg-stone-50 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <aside className="lg:col-span-1">
            <div className="bg-stone-50 p-6 sticky top-24">
              <h2 className="font-medium text-stone-900 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-stone-600">
                  <span>
                    Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
                  </span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-stone-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
              </div>

              <div className="border-t border-stone-200 pt-4 mb-6">
                <div className="flex justify-between font-medium text-stone-900">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-stone-900 text-white text-sm tracking-widest uppercase py-4 hover:bg-stone-700 transition-colors mb-3">
                Checkout
              </button>
              <Link
                href="/products"
                className="block text-center text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
