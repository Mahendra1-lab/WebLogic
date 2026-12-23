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

    // 👇 EMAIL BHEJEIN
    try {
      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: customerEmail,
        subject: `Order Confirmation - ${tenant.name}`,
        html: `<h2>Thank you ${customerName}!</h2><p>Your order of $${totalAmount} is confirmed.</p>`,
      });
      console.log('✅ Email sent!');
    } catch (emailError) {
      console.error('❌ Email failed:', emailError);
    }

    // 👇 WHATSAPP BHEJEIN
    try {
      await twilioClient.messages.create({
        body: `Hi ${customerName}, aapka order (Total: $${totalAmount}) ${tenant.name} par place ho gaya hai. Delivery address: ${address}. Thank you!`,
        from: 'whatsapp:+17372508034', // 👈 Twilio ka naya Sandbox Number
        to: 'whatsapp:+919024766145', // 👈 Aapka verified number
      });
      console.log('✅ WhatsApp sent to +919024766145!');
    } catch (whatsappError) {
      console.error('❌ WhatsApp failed:', whatsappError);
    }

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (error: any) {
    console.error('Checkout Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 },
    );
  }
}
