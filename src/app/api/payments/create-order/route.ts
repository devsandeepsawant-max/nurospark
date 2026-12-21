import { NextResponse } from "next/server";
import { signDemoPayment } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";
import { generateId } from "@/lib/utils";
import { paymentOrderSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = paymentOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid order details." }, { status: 400 });
    }

    const store = getStore();
    const course = store.courses.find((c) => c.id === parsed.data.courseId);
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    // Authoritative server-side fee calculation — never trust client amount
    const fullFee = course.feeInr;
    const amountInr =
      parsed.data.paymentPlan === "INSTALLMENT" && course.installmentAvailable
        ? Math.ceil(fullFee / 2)
        : fullFee;

    const receiptNumber = `NS-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret) {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amountInr * 100, // paise
          currency: "INR",
          receipt: receiptNumber,
          notes: {
            courseId: course.id,
            courseTitle: course.title,
            paymentPlan: parsed.data.paymentPlan,
          },
        }),
      });

      if (!rzpRes.ok) {
        return NextResponse.json({ error: "Razorpay order creation failed." }, { status: 502 });
      }
      const order = (await rzpRes.json()) as { id: string; amount: number; currency: string };

      const record = {
        id: generateId("pay"),
        courseId: course.id,
        courseTitle: course.title,
        customerName: parsed.data.customerName,
        customerEmail: parsed.data.customerEmail,
        customerPhone: parsed.data.customerPhone,
        amountInr,
        paymentPlan: parsed.data.paymentPlan,
        razorpayOrderId: order.id,
        receiptNumber,
        status: "CREATED" as const,
        mode: "live" as const,
        createdAt: new Date().toISOString(),
      };
      store.payments.unshift(record);
      logActivity("Checkout", "ORDER_CREATED", "Payment", `${receiptNumber} · ${course.title} (₹${amountInr})`);

      return NextResponse.json({
        mode: "live",
        keyId,
        orderId: order.id,
        amountPaise: order.amount,
        currency: order.currency,
        receiptNumber,
        amountInr,
        courseTitle: course.title,
      });
    }

    // Safe demo mode when Razorpay credentials aren't configured yet
    const demoOrderId = `order_demo_${Date.now().toString(36)}`;
    const demoPaymentId = `pay_demo_${Math.random().toString(36).slice(2, 10)}`;
    const demoSignature = signDemoPayment(demoOrderId, demoPaymentId);

    const record = {
      id: generateId("pay"),
      courseId: course.id,
      courseTitle: course.title,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone,
      amountInr,
      paymentPlan: parsed.data.paymentPlan,
      razorpayOrderId: demoOrderId,
      receiptNumber,
      status: "CREATED" as const,
      mode: "demo" as const,
      createdAt: new Date().toISOString(),
    };
    store.payments.unshift(record);
    logActivity("Checkout (Demo)", "ORDER_CREATED", "Payment", `${receiptNumber} · ${course.title} (₹${amountInr})`);

    return NextResponse.json({
      mode: "demo",
      orderId: demoOrderId,
      amountPaise: amountInr * 100,
      currency: "INR",
      receiptNumber,
      amountInr,
      courseTitle: course.title,
      demoPayload: {
        razorpayOrderId: demoOrderId,
        razorpayPaymentId: demoPaymentId,
        razorpaySignature: demoSignature,
      },
    });
  } catch {
    return NextResponse.json({ error: "Unable to initiate checkout." }, { status: 400 });
  }
}

