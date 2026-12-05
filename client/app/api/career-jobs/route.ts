import { NextResponse } from "next/server";
import { careerService } from "@/lib/hrms-careers";

export async function GET() {
  const hrms = careerService();
  if (hrms) {
    try {
      const response = await hrms("jobs");
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data?.items)) {
          return NextResponse.json({ items: data.items }, { headers: { "Cache-Control": "no-store" } });
        }
      }
      console.error("HRMS career listings failed", response.status);
    } catch (error) {
      console.error("HRMS career listings request failed", error);
    }
  }
  return NextResponse.json({ message: "Openings are temporarily unavailable." }, { status: 503 });
}
