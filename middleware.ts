import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { locales, defaultLocale } from '@/lib/i18n'

// Enhanced middleware with language detection
export function middleware(request: NextRequest) {
  // Handle language detection
  const { pathname } = request.nextUrl
  
  // Check if the pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )
  
  // If we already have a locale, continue normally
  if (pathnameHasLocale) {
    return NextResponse.next()
  }
  
  // Check if language is already set in cookie
  const cookieLang = request.cookies.get('NEXT_LOCALE')?.value
  
  // Determine which language to use
  let lang = cookieLang || defaultLocale
  
  // If no cookie, detect from browser preferences
  if (!cookieLang) {
    const headers = request.headers
    const acceptLanguage = headers.get('accept-language')
    
    if (acceptLanguage) {
      const languages = acceptLanguage.split(',')[0].split('-')[0]
      if (locales.includes(languages as any)) {
        lang = languages
      }
    }
  }
  
  // Redirect to the localized path
  const newPath = `/${lang}${pathname}`
  
  // Set cookie and redirect
  const response = NextResponse.redirect(new URL(newPath, request.url))
  response.cookies.set('NEXT_LOCALE', lang, {
    maxAge: 60 * 60 * 24 * 30, // 30 days
    httpOnly: true,
    path: '/',
  })
  
  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public directory files (e.g., .svg, .png, .jpg, .jpeg, .gif, .webp)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}