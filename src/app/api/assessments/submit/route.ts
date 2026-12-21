import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/integrations";
import { getStore, logActivity } from "@/lib/store";
import { generateId } from "@/lib/utils";
import { assessmentSubmitSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`assessment:${ip}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many submissions. Please try again shortly." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = assessmentSubmitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid assessment submission." }, { status: 400 });
    }

    const store = getStore();
    const assessment = store.assessments.find((a) => a.id === parsed.data.assessmentId);
    if (!assessment) {
      return NextResponse.json({ error: "Assessment not found." }, { status: 404 });
    }

    const score = parsed.data.answers.reduce((acc, v) => acc + v, 0);
    const maxScore = assessment.questions.reduce(
      (acc, q) => acc + Math.max(...q.options.map((o) => o.score)),
      0
    );

    const band =
      assessment.bands.find((b) => score >= b.min && score <= b.max) ||
      assessment.bands[assessment.bands.length - 1];

    const attempt = {
      id: generateId("att"),
      assessmentId: assessment.id,
      assessmentTitle: assessment.title,
      score,
      maxScore,
      bandLabel: band.label,
      leadName: parsed.data.consentGiven ? parsed.data.leadName : undefined,
      leadEmail: parsed.data.consentGiven ? parsed.data.leadEmail || undefined : undefined,
      consentGiven: Boolean(parsed.data.consentGiven),
      createdAt: new Date().toISOString(),
    };

    store.attempts.unshift(attempt);

    if (parsed.data.consentGiven && parsed.data.leadEmail && parsed.data.leadName) {
      const now = new Date().toISOString();
      store.leads.unshift({
        id: generateId("lead"),
        fullName: parsed.data.leadName,
        email: parsed.data.leadEmail,
        whatsapp: "Provided via assessment",
        interestedIn: assessment.title,
        message: `Completed reflection (${band.label}, score ${score}/${maxScore})`,
        source: `assessment:${assessment.slug}`,
        consentGiven: true,
        status: "NEW",
        followUpNotes: [],
        createdAt: now,
        updatedAt: now,
      });
      logActivity("Assessment", "ASSESSMENT_LEAD", "Lead", `${parsed.data.leadName} · ${assessment.title}`);
    }

    return NextResponse.json({
      attemptId: attempt.id,
      score,
      maxScore,
      band,
      disclaimer: assessment.limitations,
    });
  } catch {
    return NextResponse.json({ error: "Unable to score assessment." }, { status: 400 });
  }
}

