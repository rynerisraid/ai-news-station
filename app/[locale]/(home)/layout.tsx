import type React from "react"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { NextIntlClientProvider } from "next-intl"
import { getTranslations, defaultLocale } from "@/lib/i18n"
import { getTranslations as getTranslationsServer } from "next-intl/server"
import "../../globals.css"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  // Await params before accessing locale
  const { locale } = await params;
  
  // Use default locale if no locale is provided
  const effectiveLocale = locale || defaultLocale
  
  const t = await getTranslationsServer({ locale: effectiveLocale, namespace: 'homepage' })
  
  return {
    title: "AI News Station",
    description: t('subtitle'),
    generator: 'mttt'
  }
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode
  params?: Promise<{ locale?: string }>
}) {
  // Await params before accessing locale
  const { locale: localeParam } = (await params) || {}
  const locale = localeParam || defaultLocale
  const messages = await getTranslations(locale)
  
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="font-sans">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}