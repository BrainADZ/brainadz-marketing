import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const endpoint = process.env.HRMS_CAREER_API_URL;
  const key = process.env.HRMS_CAREER_INGEST_KEY_MARKETING;
  if (!endpoint || !key) {
    return NextResponse.json({ message: 'Applications are temporarily unavailable.' }, { status: 503 });
  }
  try {
    const form = await request.formData();
    const response = await fetch(`${endpoint.replace(/\/$/, '')}/api/integrations/career/applications`, {
      method: 'POST',
      headers: {
        'X-Requested-With': 'hrms',
        'X-BrainADZ-Career-Site': 'marketing',
        'X-BrainADZ-Career-Key': key,
      },
      body: form,
      cache: 'no-store',
    });
    if (!response.ok) {
      console.error('HRMS career intake failed', response.status);
      return NextResponse.json({ message: 'Application could not be saved. Please try again.' }, { status: 502 });
    }
    return NextResponse.json({ message: 'Application submitted successfully.' }, { status: 201 });
  } catch (error) {
    console.error('Career application forwarding failed', error);
    return NextResponse.json({ message: 'Application could not be saved. Please try again.' }, { status: 502 });
  }
}
