import type React from "react";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { SessionWrapper } from "@/components/auth/session-wrapper";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, defaultLocale } from "@/lib/i18n";
import { getTranslations as getTranslationsServer } from "next-intl/server";
import { Toaster } from "@/components/ui/sonner";
import Navigation from "@/components/navigation";
import "./globals.css";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Await params before accessing locale
  const { locale } = await params;

  // Use default locale if no locale is provided
  const effectiveLocale = locale || defaultLocale;

  const t = await getTranslationsServer({
    locale: effectiveLocale,
    namespace: "homepage",
  });

  return {
    title: "AI Data Platform",
    description: t("subtitle"),
    generator: "mttt",
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params?: Promise<{ locale?: string }>;
}) {
  // Await params before accessing locale
  const { locale: localeParam } = (await params) || {};
  const locale = localeParam || defaultLocale;
  const messages = await getTranslations(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="font-sans">
        <SessionWrapper>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              disableTransitionOnChange>
              <div className="flex min-h-screen flex-col">
                <Toaster />
                {children}
              </div>
            </ThemeProvider>
          </NextIntlClientProvider>
        </SessionWrapper>
      </body>
    </html>
  );
}
