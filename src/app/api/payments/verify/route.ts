import { NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";
import { paymentVerifySchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = paymentVerifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payment verification payload." }, { status: 400 });
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = parsed.data;
    const valid = verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);
    if (!valid) {
      return NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
    }

    const store = getStore();
    const payment = store.payments.find((p) => p.razorpayOrderId === razorpayOrderId);
    if (!payment) {
      return NextResponse.json({ error: "Payment order not found." }, { status: 404 });
    }

    payment.razorpayPaymentId = razorpayPaymentId;
    payment.status = "PAID";
    logActivity(
      payment.customerName,
      "PAYMENT_VERIFIED",
      "Payment",
      `${payment.receiptNumber} · ${payment.courseTitle} (${payment.mode})`
    );

    return NextResponse.json({
      verified: true,
      receiptNumber: payment.receiptNumber,
      courseTitle: payment.courseTitle,
      amountInr: payment.amountInr,
      mode: payment.mode,
      status: payment.status,
    });
  } catch {
    return NextResponse.json({ error: "Unable to verify payment." }, { status: 400 });
  }
}

