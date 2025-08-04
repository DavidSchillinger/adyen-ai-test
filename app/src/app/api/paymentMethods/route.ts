import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const ADYEN_API_KEY = process.env.ADYEN_API_KEY;
const ADYEN_MERCHANT_ACCOUNT = process.env.ADYEN_MERCHANT_ACCOUNT;
const ADYEN_API_URL = 'https://checkout-test.adyen.com/v71/paymentMethods';

export async function POST(req: NextRequest) {
  if (!ADYEN_API_KEY || !ADYEN_MERCHANT_ACCOUNT) {
    console.error('Adyen API key or merchant account not set');
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch (e) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const payload = {
    merchantAccount: ADYEN_MERCHANT_ACCOUNT,
    ...body,
  };

  try {
    const { data } = await axios.post(ADYEN_API_URL, payload, {
      headers: {
        'x-api-key': ADYEN_API_KEY,
        'content-type': 'application/json',
      },
    });
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Adyen /paymentMethods error:', error?.response?.data || error.message);
    return NextResponse.json({ error: 'Failed to fetch payment methods' }, { status: 502 });
  }
}
