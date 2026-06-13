import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your revalsys account to manage orders and wishlist.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
