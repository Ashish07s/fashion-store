import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-16 min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <p className="font-serif text-8xl text-stone-200 mb-4">404</p>
      <h1 className="font-serif text-3xl text-stone-900 mb-3">Page not found</h1>
      <p className="text-stone-500 mb-8 max-w-sm">
        The page you&apos;re looking for has moved or doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="bg-stone-900 text-white text-sm tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
