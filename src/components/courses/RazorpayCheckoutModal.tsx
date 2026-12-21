"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Lock, ShieldCheck, X } from "lucide-react";
import type { Course } from "@/lib/types";
import { formatInr } from "@/lib/utils";

export function RazorpayCheckoutModal({
  course,
  open,
  onClose,
}: {
  course: Course;
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState<"FULL" | "INSTALLMENT">("FULL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    receiptNumber: string;
    amountInr: number;
    mode: string;
  } | null>(null);

  if (!open) return null;

  const dueNow = plan === "INSTALLMENT" && course.installmentAvailable ? Math.ceil(course.feeInr / 2) : course.feeInr;

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const orderRes = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: course.id,
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          paymentPlan: plan,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setError(orderData.error || "Unable to create order.");
        setLoading(false);
        return;
      }

      if (orderData.mode === "demo" && orderData.demoPayload) {
        const verifyRes = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData.demoPayload),
        });
        const verifyData = await verifyRes.json();
        if (!verifyRes.ok) {
          setError(verifyData.error || "Payment verification failed.");
        } else {
          setReceipt({
            receiptNumber: verifyData.receiptNumber,
            amountInr: verifyData.amountInr,
            mode: verifyData.mode,
          });
        }
      } else {
        setError(
          "Live Razorpay order created. Load checkout.razorpay.com SDK in production with NEXT_PUBLIC_RAZORPAY_KEY_ID configured."
        );
      }
    } catch {
      setError("Network error while creating checkout order.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1412]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-7 border border-[#DFE6E0] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 h-8 w-8 inline-flex items-center justify-center rounded-full border border-[#DFE6E0] text-[#526056] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {receipt ? (
          <div className="text-center space-y-4 py-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#4ADE80]/20 text-[#166534]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#0F1412]">
              {receipt.mode === "demo" ? "Sandbox Registration Confirmed" : "Payment Verified"}
            </h3>
            <p className="text-sm text-[#526056]">
              Server-side HMAC signature verification succeeded for <strong>{course.title}</strong>.
            </p>
            <div className="rounded-xl bg-[#F8FAF8] border border-[#DFE6E0] p-4 text-left text-sm space-y-1">
              <div className="flex justify-between"><span className="text-[#526056]">Receipt</span><strong>{receipt.receiptNumber}</strong></div>
              <div className="flex justify-between"><span className="text-[#526056]">Amount</span><strong>{formatInr(receipt.amountInr)}</strong></div>
              <div className="flex justify-between"><span className="text-[#526056]">Mode</span><strong className="uppercase">{receipt.mode}</strong></div>
            </div>
            {receipt.mode === "demo" && (
              <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                Demo mode is active because Razorpay live keys are not yet configured in environment variables.
              </p>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-[#0F1412] py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleCheckout} className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">Secure Registration</p>
              <h3 className="font-heading text-xl font-bold text-[#0F1412] mt-1">{course.title}</h3>
            </div>

            {course.installmentAvailable && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPlan("FULL")}
                  className={`rounded-xl border p-3 text-left text-xs cursor-pointer ${plan === "FULL" ? "border-[#15803D] bg-[#EAF5EE]" : "border-[#DFE6E0]"}`}
                >
                  <span className="block font-bold text-[#0F1412]">Full Payment</span>
                  <span className="text-[#526056]">{formatInr(course.feeInr)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlan("INSTALLMENT")}
                  className={`rounded-xl border p-3 text-left text-xs cursor-pointer ${plan === "INSTALLMENT" ? "border-[#15803D] bg-[#EAF5EE]" : "border-[#DFE6E0]"}`}
                >
                  <span className="block font-bold text-[#0F1412]">Installment (50%)</span>
                  <span className="text-[#526056]">{formatInr(Math.ceil(course.feeInr / 2))} now</span>
                </button>
              </div>
            )}

            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Phone / WhatsApp (+91...)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#D2DDD4] bg-[#F8FAF8] px-4 py-2.5 text-sm"
            />

            {error && <p className="text-xs text-red-700 bg-red-50 rounded-lg p-2.5">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1412] py-3.5 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              Proceed · {formatInr(dueNow)}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#526056]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#166534]" />
              Razorpay backend-verified checkout · HMAC-SHA256 signed
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

