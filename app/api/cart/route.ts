import { NextResponse } from 'next/server';
import { getCartData } from '@/utils/cartDataSource';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const fail = searchParams.get('fail') === '1';
  const latencyParam = Number(searchParams.get('latency'));
  const latencyMs = Number.isFinite(latencyParam) ? latencyParam : 600;

  try {
    const data = await getCartData({ simulateFailure: fail, latencyMs });
    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: 'Unable to fetch cart data. Please try again later.' },
      { status: 500 }
    );
  }
}
