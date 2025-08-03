import { getRequestConfig } from "next-intl/server"

// Simplified i18n configuration using cookie-based approach

export const locales = ["en", "zh"] as const 
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "zh" // Changed to zh as requested

export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
}

export const localeFlags: Record<Locale, string> = {
  en: "🇺🇸",
  zh: "🇨🇳",
}

// Simple function to get messages based on locale
export async function getTranslations(locale: string) {
  try {
    return (await import(`./i18n/${locale}.json`)).default
  } catch (error) {
    // Fallback to English if locale file not found
    return (await import(`./i18n/en.json`)).default
  }
}

export default getRequestConfig(async ({ locale }) => {
  // Validate that the locale is valid
  if (!locale || !locales.includes(locale as Locale)) {
    // If locale is not valid, use the default locale
    locale = defaultLocale;
  }
  
  return {
    locale,
    messages: await getTranslations(locale),
  }
})