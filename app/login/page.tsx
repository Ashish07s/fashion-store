"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: typeof errors = {};
    if (!form.email.includes("@")) errs.email = "Enter a valid email address.";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    // Simulated sign-in delay
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    router.push("/");
  };

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center bg-stone-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-serif text-2xl tracking-widest uppercase text-stone-900">
            revalsys
          </Link>
          <p className="text-stone-500 text-sm mt-2">Sign in to your account</p>
        </div>

        <div className="bg-white p-8 shadow-sm border border-stone-100">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs tracking-wider uppercase text-stone-500 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`w-full px-4 py-3 border text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none transition-colors ${
                  errors.email ? "border-red-400 focus:border-red-500" : "border-stone-200 focus:border-stone-500"
                }`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-xs tracking-wider uppercase text-stone-500">
                  Password
                </label>
                <button type="button" className="text-xs text-stone-400 hover:text-stone-700 transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className={`w-full px-4 py-3 pr-10 border text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none transition-colors ${
                    errors.password ? "border-red-400 focus:border-red-500" : "border-stone-200 focus:border-stone-500"
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-stone-900 text-white text-sm tracking-widest uppercase py-4 hover:bg-stone-700 disabled:opacity-60 transition-colors mt-2"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 border-t border-stone-100" />
            <span className="text-xs text-stone-400">or</span>
            <div className="flex-1 border-t border-stone-100" />
          </div>

          {/* Guest */}
          <Link
            href="/products"
            className="block text-center border border-stone-200 text-stone-600 text-sm tracking-wider uppercase py-4 hover:border-stone-500 hover:text-stone-900 transition-colors"
          >
            Continue as Guest
          </Link>
        </div>

        {/* Register link */}
        <p className="text-center text-sm text-stone-500 mt-6">
          Don&apos;t have an account?{" "}
          <button className="text-stone-900 underline underline-offset-2 hover:text-stone-600 transition-colors">
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}
