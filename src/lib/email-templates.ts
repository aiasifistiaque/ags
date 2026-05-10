import type { ContactFormData } from './validations';
import type { ApplyFormData } from './validations';

const brandColor = '#0A5C36';
const accentColor = '#F5A623';

function baseLayout(content: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Akashbari Global Services</title>
</head>
<body style="margin:0;padding:0;background:#FAFAF8;font-family:'DM Sans',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#FAFAF8;padding:20px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
<tr><td style="background:${brandColor};padding:32px 40px;text-align:center;">
<h1 style="color:#fff;margin:0;font-size:24px;font-weight:700;">Akashbari Global Services</h1>
<p style="color:rgba(255,255,255,0.85);margin:4px 0 0;font-size:14px;">Dream Big. Study Globally. Succeed Everywhere.</p>
</td></tr>
<tr><td style="padding:40px;">
${content}
</td></tr>
<tr><td style="background:#f5f5f0;padding:24px 40px;text-align:center;border-top:1px solid #e5e7eb;">
<p style="margin:0;color:#6b7280;font-size:13px;">Akashbari Global Services | Banani, Dhaka, Bangladesh</p>
<p style="margin:4px 0 0;color:#6b7280;font-size:13px;">📞 +880 1701294451 | ✉️ akashbariglobalservices@gmail.com</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export function contactEmailTemplate(data: ContactFormData): string {
  const content = `
<h2 style="color:${brandColor};margin:0 0 24px;font-size:20px;">New Contact Form Submission</h2>
<table width="100%" cellpadding="0" cellspacing="0">
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;">
<strong style="color:#374151;">Name:</strong><span style="color:#1c1c1c;margin-left:12px;">${data.name}</span>
</td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;">
<strong style="color:#374151;">Email:</strong><span style="color:#1c1c1c;margin-left:12px;">${data.email}</span>
</td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;">
<strong style="color:#374151;">Phone:</strong><span style="color:#1c1c1c;margin-left:12px;">${data.phone || 'Not provided'}</span>
</td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;">
<strong style="color:#374151;">Subject:</strong><span style="color:#1c1c1c;margin-left:12px;">${data.subject}</span>
</td></tr>
<tr><td style="padding:16px 0;">
<strong style="color:#374151;display:block;margin-bottom:8px;">Message:</strong>
<p style="background:#f9fafb;border-left:4px solid ${brandColor};padding:16px;margin:0;color:#1c1c1c;border-radius:0 8px 8px 0;">${data.message}</p>
</td></tr>
</table>`;
  return baseLayout(content);
}

export function contactAckTemplate(data: ContactFormData): string {
  const content = `
<h2 style="color:${brandColor};margin:0 0 8px;font-size:20px;">Thank you, ${data.name}!</h2>
<p style="color:#6b7280;margin:0 0 24px;">We've received your message and will get back to you within 24 hours.</p>
<div style="background:#f0f7f4;border-radius:8px;padding:20px;margin:0 0 24px;">
<p style="margin:0;color:#374151;"><strong>Your message:</strong></p>
<p style="margin:8px 0 0;color:#1c1c1c;">${data.message}</p>
</div>
<a href="https://wa.me/8801701294451" style="display:inline-block;background:${accentColor};color:#fff;text-decoration:none;padding:12px 28px;border-radius:8px;font-weight:600;">Chat on WhatsApp</a>`;
  return baseLayout(content);
}

export function applyEmailTemplate(data: ApplyFormData): string {
  const content = `
<h2 style="color:${brandColor};margin:0 0 24px;font-size:20px;">New Application Received</h2>
<table width="100%" cellpadding="0" cellspacing="0">
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Name:</strong><span style="margin-left:12px;">${data.firstName} ${data.lastName}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Email:</strong><span style="margin-left:12px;">${data.email}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Phone:</strong><span style="margin-left:12px;">${data.phone}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Destination:</strong><span style="margin-left:12px;">${data.countryOfInterest}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Study Level:</strong><span style="margin-left:12px;">${data.studyLevel}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Intake:</strong><span style="margin-left:12px;">${data.preferredIntake}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">Qualification:</strong><span style="margin-left:12px;">${data.currentQualification}</span></td></tr>
<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">IELTS Score:</strong><span style="margin-left:12px;">${data.ieltsScore || 'Not provided'}</span></td></tr>
${data.universityOfInterest ? `<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb;"><strong style="color:#374151;">University Interest:</strong><span style="margin-left:12px;">${data.universityOfInterest}</span></td></tr>` : ''}
${data.message ? `<tr><td style="padding:16px 0;"><strong style="color:#374151;display:block;margin-bottom:8px;">Additional Notes:</strong><p style="background:#f9fafb;border-left:4px solid ${brandColor};padding:16px;margin:0;border-radius:0 8px 8px 0;">${data.message}</p></td></tr>` : ''}
</table>`;
  return baseLayout(content);
}

export function applyAckTemplate(data: ApplyFormData): string {
  const content = `
<h2 style="color:${brandColor};margin:0 0 8px;font-size:20px;">Application Received!</h2>
<p style="color:#6b7280;margin:0 0 24px;">Hi ${data.firstName}, your application has been received successfully. Our team will contact you within 24 hours to discuss next steps.</p>
<div style="background:#f0f7f4;border-radius:8px;padding:20px;margin:0 0 24px;">
<h3 style="margin:0 0 12px;color:${brandColor};font-size:16px;">What happens next?</h3>
<ol style="margin:0;padding-left:20px;color:#374151;">
<li style="margin-bottom:8px;">Our counsellor will review your profile</li>
<li style="margin-bottom:8px;">You'll receive a call within 24 hours</li>
<li style="margin-bottom:8px;">We'll shortlist universities matching your profile</li>
<li>Application process begins!</li>
</ol>
</div>
<a href="https://wa.me/8801701294451" style="display:inline-block;background:${accentColor};color:#fff;text-decoration:none;padding:12px 28px;border-radius:8px;font-weight:600;">Chat with Us on WhatsApp</a>`;
  return baseLayout(content);
}
