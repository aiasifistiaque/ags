import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { applySchema } from '@/lib/validations';
import { applyEmailTemplate, applyAckTemplate } from '@/lib/email-templates';

const AGS_EMAIL = 'akashbariglobalservices@gmail.com';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const result = applySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: result.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = result.data;
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await Promise.all([
      resend.emails.send({
        from: 'AGS Applications <noreply@akashbariglobal.com>',
        to: AGS_EMAIL,
        subject: `New Application: ${data.firstName} ${data.lastName} — ${data.countryOfInterest}`,
        html: applyEmailTemplate(data),
      }),
      resend.emails.send({
        from: 'AGS <noreply@akashbariglobal.com>',
        to: data.email,
        subject: 'Your AGS Application Has Been Received',
        html: applyAckTemplate(data),
      }),
    ]);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Email delivery failed. Please try again.' }, { status: 500 });
  }
}
