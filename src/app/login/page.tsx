"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-14 px-4 bg-[#FAF9F6]">
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E6E2DA] p-8 sm:p-10 shadow-sm space-y-6">
        <div className="space-y-3 text-center flex flex-col items-center">
          <BrandLogo />
          <h1 className="font-heading text-2xl font-bold text-[#17233B] pt-2">
            Staff &amp; CMS Sign In
          </h1>
          <p className="text-sm text-[#5D6473]">
            Access the NuroSpark admin dashboard to manage courses, leads, bookings, payments, and verified site metrics.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#17233B] mb-1.5">Email Address</label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@nurospark.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-3 text-sm focus:bg-white focus:border-[#6554C0] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17233B] mb-1.5">Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-3 text-sm focus:bg-white focus:border-[#6554C0] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#17233B] py-3.5 text-sm font-semibold text-white hover:bg-[#6554C0] transition-colors cursor-pointer disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            Sign In to Dashboard
          </button>
        </form>

        <div className="rounded-xl bg-[#FAF9F6] border border-[#E6E2DA] p-3.5 text-[11.5px] text-[#5D6473] space-y-1">
          <p className="flex items-center gap-1.5 font-semibold text-[#17233B]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#3D7B70]" /> Secure Session Authentication
          </p>
          <p>
            Configure <code className="text-[#17233B]">ADMIN_EMAIL</code>, <code className="text-[#17233B]">ADMIN_PASSWORD</code>, and <code className="text-[#17233B]">AUTH_SECRET</code> in Vercel environment variables before production launch. See <code className="text-[#17233B]">README.md</code> for setup instructions.
          </p>
        </div>

        <p className="text-center text-xs text-[#5D6473]">
          <Link href="/" className="hover:text-[#17233B] underline">← Back to website</Link>
        </p>
      </div>
    </div>
  );
}

