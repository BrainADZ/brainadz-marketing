import { NextRequest, NextResponse } from "next/server";
import { careerService } from "@/lib/hrms-careers";

export const runtime = "nodejs";

const maxResumeBytes = 5 * 1024 * 1024;
const uploadTooLarge = () =>
  NextResponse.json({ message: "Resume file must be 5 MB or smaller." }, { status: 413 });

export async function POST(request: NextRequest) {
  const hrms = careerService();
  if (!hrms) {
    return NextResponse.json({ message: "Applications are temporarily unavailable." }, { status: 503 });
  }
  if (Number(request.headers.get("content-length")) > maxResumeBytes + 64 * 1024) {
    return uploadTooLarge();
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ message: "Please complete the application form." }, { status: 400 });
  }
  const resume = form.get("resume");
  if (!resume || typeof resume === "string" || resume.size === 0) {
    return NextResponse.json({ message: "Please upload your resume." }, { status: 400 });
  }
  if (resume.size > maxResumeBytes) return uploadTooLarge();

  try {
    const response = await hrms("applications", form);
    const data = await response.json().catch(() => null);
    if (response.status === 201 && Number.isInteger(data?.id)) {
      return NextResponse.json({ message: "Application submitted successfully." }, { status: 201 });
    }
    if (response.status === 409) {
      return NextResponse.json(
        { message: "This opening is no longer accepting applications. Please select another role." },
        { status: 409 },
      );
    }
    if (response.status === 413) return uploadTooLarge();
    if (response.status === 400 && typeof data?.error === "string") {
      return NextResponse.json({ message: data.error }, { status: 400 });
    }
    console.error("HRMS career intake failed", response.status);
  } catch (error) {
    console.error("Career application forwarding failed", error);
  }
  return NextResponse.json({ message: "Application could not be saved. Please try again." }, { status: 502 });
}
