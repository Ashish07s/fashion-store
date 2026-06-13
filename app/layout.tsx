import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "revalsys — Modern Fashion Store",
    template: "%s | revalsys",
  },
  description:
    "Thoughtfully crafted fashion pieces for the modern wardrobe. Explore our curated collection of dresses, jackets, knitwear, and more.",
  keywords: ["fashion", "clothing", "style", "women", "modern wardrobe"],
  openGraph: {
    type: "website",
    siteName: "revalsys",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
