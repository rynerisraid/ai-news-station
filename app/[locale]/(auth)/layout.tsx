import type React from "react";
import { getTranslations, defaultLocale } from "@/lib/i18n";

export default async function HomeRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params?: Promise<{ locale?: string }>;
}) {
  // Await params before accessing locale
  const { locale: localeParam } = (await params) || {};
  const locale = localeParam || defaultLocale;

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      {children}
    </div>
  );
}
