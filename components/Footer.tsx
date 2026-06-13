import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-white text-lg tracking-widest uppercase mb-4">
              revalsys
            </h3>
            <p className="text-sm leading-relaxed text-stone-400">
              Thoughtfully crafted pieces for the modern wardrobe. Quality over
              quantity, always.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-stone-400 mb-4">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Shop" },
                { href: "/cart", label: "Cart" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-stone-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li>support@revalsys.com</li>
              <li>+91 9145726291</li>
              <li>Mon – Fri, 9am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} revalsys. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-stone-500">
            <Link href="/about" className="hover:text-stone-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-stone-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
