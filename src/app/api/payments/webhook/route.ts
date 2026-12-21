import { NextResponse } from "next/server";
import { verifyRazorpayWebhookSignature } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");

  if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  try {
    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: { entity?: { id?: string; order_id?: string; status?: string } };
      };
    };

    const entity = event.payload?.payment?.entity;
    const store = getStore();

    if (entity?.order_id) {
      const payment = store.payments.find((p) => p.razorpayOrderId === entity.order_id);
      if (payment) {
        if (event.event === "payment.captured") {
          payment.status = "PAID";
          payment.razorpayPaymentId = entity.id || payment.razorpayPaymentId;
          logActivity("Razorpay Webhook", "PAYMENT_CAPTURED", "Payment", payment.receiptNumber);
        } else if (event.event === "payment.failed") {
          payment.status = "FAILED";
          logActivity("Razorpay Webhook", "PAYMENT_FAILED", "Payment", payment.receiptNumber);
        } else if (event.event === "refund.processed") {
          payment.status = "REFUNDED";
          logActivity("Razorpay Webhook", "PAYMENT_REFUNDED", "Payment", payment.receiptNumber);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload" }, { status: 400 });
  }
}

