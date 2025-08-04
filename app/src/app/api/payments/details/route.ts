import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const ADYEN_API_KEY = process.env.ADYEN_API_KEY;
const ADYEN_API_URL = 'https://checkout-test.adyen.com/v71/payments/details';

export async function POST(req: NextRequest) {
  if (!ADYEN_API_KEY) {
    console.error('Adyen API key not set');
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch (e) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  try {
    const { data } = await axios.post(ADYEN_API_URL, body, {
      headers: {
        'x-api-key': ADYEN_API_KEY,
        'content-type': 'application/json',
      },
    });
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Adyen /payments/details error:', error?.response?.data || error.message);
    return NextResponse.json({ error: 'Failed to process payment details' }, { status: 502 });
  }
}
