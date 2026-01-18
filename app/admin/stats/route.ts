// app/admin/stats/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const BACKEND_URL = 'http://localhost:8080/api/admin';

interface ApiError {
  message: string;
}

async function getAuthHeaders() {
  const cookieStore = await cookies(); // ← await OBLIGATOIRE
  const token = cookieStore.get('token')?.value;

  if (!token) {
    throw new Error('Non authentifié');
  }

  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

export async function GET() {
  try {
    const headers = await getAuthHeaders();

    const [statsRes, ordersRes, topProductsRes, chartRes] = await Promise.all([
      fetch(`${BACKEND_URL}/stats`, { headers, cache: 'no-store' }),
      fetch(`${BACKEND_URL}/orders/recent`, { headers, cache: 'no-store' }),
      fetch(`${BACKEND_URL}/products/top`, { headers, cache: 'no-store' }),
      fetch(`${BACKEND_URL}/sales/last7days`, { headers, cache: 'no-store' }),
    ]);

    if (!statsRes.ok) {
      const error: ApiError = await statsRes.json().catch(() => ({ message: 'Erreur serveur' }));
      throw new Error(error.message);
    }

    const [stats, orders, topProducts, chartData] = await Promise.all([
      statsRes.json(),
      ordersRes.json(),
      topProductsRes.json(),
      chartRes.json(),
    ]);

    return NextResponse.json({ stats, orders, topProducts, chartData });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}