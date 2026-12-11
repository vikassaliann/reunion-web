import { NextResponse } from 'next/server';
import { REUNION_WHATSAPP_DIGITS } from '@/data/factCheck';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Format the message for WhatsApp
    const message = `Hello Reunion! I would like to inquire about your luxury villas.
    
*Name*: ${data.name}
*Email*: ${data.email}
*Preference*: ${data.preference}`;

    // Target WhatsApp Number
    const whatsappNumber = process.env.WHATSAPP_NUMBER || "919980208289";
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    return NextResponse.json({ url: whatsappUrl });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process inquiry' }, { status: 500 });
  }
}
