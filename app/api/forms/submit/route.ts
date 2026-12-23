import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { formTitle, fields, tenantSlug } = await req.json();

    const submission = await prisma.formSubmission.create({
      data: {
        formTitle: formTitle || 'Untitled Form',
        data: fields,
        status: 'NEW',
      },
    });

    // ✅ Tenant fetch karo
    const tenant = tenantSlug
      ? await prisma.tenant.findUnique({
          where: { slug: tenantSlug },
          select: {
            name: true,
            logo: true,
            navbarColor: true,
            navTextColor: true,
          },
        })
      : null;

    try {
      const fieldsHtml = Object.entries(fields || {})
        .map(
          ([key, value]) => `
          <tr>
            <td style="padding: 8px 12px; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #374151; width: 180px;">
              ${key}
            </td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #E2E8F0; color: #111827;">
              ${value || '—'}
            </td>
          </tr>
        `,
        )
        .join('');

      const brandName = tenant?.name || 'Your Company';
      const brandColor = tenant?.navbarColor || '#0A0A0A';
      const brandTextColor = tenant?.navTextColor || '#ffffff';
      const brandLogo = tenant?.logo || null;

      // ✅ User ka email nikalo (form fields mein se)
      const userEmail =
        fields?.Email ||
        fields?.email ||
        fields?.['Email Address'] ||
        fields?.['Email Address '] ||
        null;

      // ✅ 1. ADMIN EMAIL — full form details
      await resend.emails.send({
        from: `${brandName} <onboarding@resend.dev>`,
        to: ['msdesigner11@gmail.com'], // ✅ admin email
        subject: `📩 New Form Submission: ${formTitle || 'Contact Form'}`,
        html: `
          <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #F7F8FC; padding: 24px;">
            <div style="background: ${brandColor}; color: ${brandTextColor}; padding: 20px 24px; border-radius: 16px 16px 0 0;">
              ${
                brandLogo
                  ? `<img src="${brandLogo}" alt="${brandName}" style="height: 40px; width: auto; margin-bottom: 8px;" />`
                  : `<h1 style="margin: 0; font-size: 20px; color: ${brandTextColor};">${brandName}</h1>`
              }
              <p style="margin: 6px 0 0; font-size: 13px; color: ${brandTextColor}; opacity: 0.7;">
                New Form Submission
              </p>
            </div>
            <div style="background: #fff; padding: 24px; border-radius: 0 0 16px 16px;">
              <h2 style="margin: 0 0 16px; font-size: 18px; color: #0A0A0A;">
                ${formTitle || 'Contact Form'}
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                ${fieldsHtml}
              </table>
              <p style="margin-top: 20px; font-size: 12px; color: #94A3B8;">
                Submitted at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
              </p>
            </div>
          </div>
        `,
      });

      // ✅ 2. USER EMAIL — confirmation (agar user email hai)
      if (userEmail) {
        await resend.emails.send({
          from: `${brandName} <onboarding@resend.dev>`,
          to: [userEmail], // ✅ user email
          subject: `✅ Thank you for contacting ${brandName}`,
          html: `
            <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #F7F8FC; padding: 24px;">
              <div style="background: ${brandColor}; color: ${brandTextColor}; padding: 20px 24px; border-radius: 16px 16px 0 0;">
                ${
                  brandLogo
                    ? `<img src="${brandLogo}" alt="${brandName}" style="height: 40px; width: auto; margin-bottom: 8px;" />`
                    : `<h1 style="margin: 0; font-size: 20px; color: ${brandTextColor};">${brandName}</h1>`
                }
              </div>
              <div style="background: #fff; padding: 24px; border-radius: 0 0 16px 16px;">
                <h2 style="margin: 0 0 16px; font-size: 20px; color: #0A0A0A;">
                  ✅ Thank you for reaching out!
                </h2>
                <p style="margin: 0 0 16px; font-size: 15px; color: #374151; line-height: 1.6;">
                  Hi there,
                </p>
                <p style="margin: 0 0 16px; font-size: 15px; color: #374151; line-height: 1.6;">
                  We've received your message and our team will get back to you within 24 hours.
                </p>
                <p style="margin: 0 0 16px; font-size: 15px; color: #374151; line-height: 1.6;">
                  Here's a summary of what you submitted:
                </p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
                  ${fieldsHtml}
                </table>
                <p style="margin: 24px 0 0; font-size: 13px; color: #94A3B8;">
                  Submitted at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                </p>
              </div>
              <p style="text-align: center; font-size: 12px; color: #94A3B8; margin-top: 16px;">
                © ${new Date().getFullYear()} ${brandName}. All rights reserved.
              </p>
            </div>
          `,
        });
      }
    } catch (emailErr: any) {
      console.error('❌ Email send failed:', emailErr?.message || emailErr);
    }

    return NextResponse.json({ success: true, id: submission.id });
  } catch (error: any) {
    console.error('Form submission error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to submit form' },
      { status: 500 },
    );
  }
}
