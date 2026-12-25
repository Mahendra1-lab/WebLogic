import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Resend } from 'resend';
import twilio from 'twilio';

const resend = new Resend(process.env.RESEND_API_KEY);
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN,
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      tenantSlug,
      customerName,
      customerEmail,
      items,
      totalAmount,
      customerPhone,
      address,
    } = body;

    const tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug },
    });

    if (!tenant) {
      return NextResponse.json({ error: 'Store not found' }, { status: 404 });
    }

    const order = await prisma.order.create({
      data: {
        tenantId: tenant.id,
        customerName: customerName || 'Guest',
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        address: address,
        totalAmount: totalAmount,
        items: items,
        status: 'COD_PENDING',
      },
    });

    let emailResult = { sent: false, error: null as any };
    let whatsappResult = { sent: false, error: null as any };

    // 👇 EMAIL BHEJEIN — Resend ka { data, error } properly check karein
    try {
      const { data, error } = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: [customerEmail, 'msdesigner2011@gmail.com'], // apni email bhi add karein
        subject: `Order Confirmation - ${tenant.name}`,
        html: `<h2>Thank you ${customerName}!</h2><p>Your order of ₹${totalAmount} is confirmed.</p>`,
      });

      if (error) {
        console.error('❌ Resend error:', error);
        emailResult = { sent: false, error };
      } else {
        console.log('✅ Email sent! ID:', data?.id);
        emailResult = { sent: true, error: null };
      }
    } catch (emailError: any) {
      console.error('❌ Email exception:', emailError);
      emailResult = { sent: false, error: emailError?.message || 'Exception' };
    }

    // 👇 WHATSAPP BHEJEIN
    try {
      await twilioClient.messages.create({
        body: `Hi ${customerName}, aapka order (Total: ₹${totalAmount}) ${tenant.name} par place ho gaya hai. Delivery address: ${address}. Thank you!`,
        from: 'whatsapp:+17372508034',
        to: `whatsapp:${customerPhone || '+919024766145'}`,
      });
      console.log('✅ WhatsApp sent!');
      whatsappResult = { sent: true, error: null };
    } catch (whatsappError: any) {
      console.error('❌ WhatsApp failed:', whatsappError);
      whatsappResult = {
        sent: false,
        error: whatsappError?.message || 'Exception',
      };
    }

    // 🔍 DEBUG info — frontend ko bhi bhejo
    return NextResponse.json({
      success: true,
      orderId: order.id,
      emailSent: emailResult.sent,
      emailError: emailResult.error,
      whatsappSent: whatsappResult.sent,
      whatsappError: whatsappResult.error,
    });
  } catch (error: any) {
    console.error('Checkout Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 },
    );
  }
}
