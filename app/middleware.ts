// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Liste des routes protégées (ajoute toutes tes pages admin ici)
const protectedRoutes = [
  '/admin',
  '/admin/orders',
  '/admin/products',
  '/admin/categories',
  // Ajoute toutes les autres pages admin
]

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value // ou ton nom de cookie

  // Si la route est protégée ET pas de token → redirige vers login
  const isProtected = protectedRoutes.some(route => 
    request.nextUrl.pathname.startsWith(route)
  )

  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Optionnel : si token existe mais rôle pas ADMIN → redirige
  // (tu peux décoder le JWT ici si besoin)

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*', // protège tout ce qui commence par /admin
    // Ajoute d'autres patterns si besoin
  ],
}