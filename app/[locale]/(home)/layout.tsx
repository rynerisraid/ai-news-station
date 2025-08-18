import type React from "react";
import { getTranslations, defaultLocale } from "@/lib/i18n";
import Navigation from "@/components/navigation";
import "../../globals.css";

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
  const messages = await getTranslations(locale);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navigation className="bg-background dark:bg-background" />
      </div>
      <main className="pt-16 flex-1">{children}</main>
    </div>
  );
}
