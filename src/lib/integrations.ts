import crypto from "crypto";
import type { Lead } from "./types";

/**
 * Simple in-memory rate limiter suitable for single-node/serverless bursts.
 * Replace with Upstash Redis / Vercel KV for distributed multi-region enforcement.
 */
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, limit = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}

/**
 * Verify Razorpay Checkout signature on the server using HMAC-SHA256.
 * Never trust frontend payment success callbacks without this check.
 */
export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    // Only allow demo-mode deterministic signature when Razorpay is unconfigured
    if (!orderId.startsWith("order_demo_")) return false;
    const expectedDemo = crypto
      .createHmac("sha256", "nurospark-demo-razorpay-key")
      .update(`${orderId}|${paymentId}`)
      .digest("hex");
    return safeEqualHex(signature, expectedDemo);
  }
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return safeEqualHex(signature, expected);
}

export function verifyRazorpayWebhookSignature(rawBody: string, signature: string | null): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqualHex(signature, expected);
}

export function signDemoPayment(orderId: string, paymentId: string): string {
  return crypto
    .createHmac("sha256", "nurospark-demo-razorpay-key")
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Configurable CRM dispatch (HubSpot / Zoho / Freshsales / generic webhook).
 * Keeps all API tokens strictly server-side.
 */
export async function dispatchLeadToCrm(lead: Lead): Promise<{ synced: boolean; provider?: string }> {
  const provider = (process.env.CRM_PROVIDER || "webhook").toLowerCase();
  try {
    if (provider === "hubspot" && process.env.HUBSPOT_PRIVATE_APP_TOKEN) {
      const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUBSPOT_PRIVATE_APP_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          properties: {
            email: lead.email,
            firstname: lead.fullName,
            phone: lead.whatsapp,
            city: lead.city || "",
            lifecyclestage: "lead",
          },
        }),
      });
      return { synced: res.ok, provider: "hubspot" };
    }

    if (provider === "webhook" && process.env.CRM_WEBHOOK_URL) {
      const res = await fetch(process.env.CRM_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "lead.created", lead }),
      });
      return { synced: res.ok, provider: "webhook" };
    }

    // Zoho / Freshsales adapters can be wired here when tokens are configured.
    return { synced: false };
  } catch (err) {
    console.error("[CRM] Dispatch failed:", err);
    return { synced: false, provider };
  }
}

export async function sendLeadEmailNotification(lead: Lead): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const from = process.env.NOTIFICATION_FROM_EMAIL || "NuroSpark <onboarding@resend.dev>";
  const to = process.env.NOTIFICATION_TO_EMAIL || "wecare@nurospark.com";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New NuroSpark Enquiry: ${lead.fullName} (${lead.interestedIn || "General"})`,
        text: [
          `Name: ${lead.fullName}`,
          `Email: ${lead.email}`,
          `WhatsApp: ${lead.whatsapp}`,
          `City: ${lead.city || "-"}`,
          `Interested In: ${lead.interestedIn || "-"}`,
          `Background: ${lead.background || "-"}`,
          `Source: ${lead.source}`,
          `UTM: ${lead.utmSource || "-"} / ${lead.utmMedium || "-"} / ${lead.utmCampaign || "-"}`,
          `Message: ${lead.message || "-"}`,
        ].join("\n"),
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Email] Failed:", err);
    return false;
  }
}

