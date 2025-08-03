"use client"

import { Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// 定义语言类型
type Locale = "en" | "zh"; //| "ja" | "ko";

// 定义语言名称映射
const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  //ja: "日本語",
  //ko: "한국어",
}

// 定义语言旗帜映射
const localeFlags: Record<Locale, string> = {
  en: "🇺🇸",
  zh: "🇨🇳",
  //ja: "🇯🇵",
  //ko: "🇰🇷",
}

interface LanguageToggleProps {
  currentLocale: Locale
  onLocaleChange: (locale: Locale) => void
}

export function LanguageToggle({ currentLocale, onLocaleChange }: LanguageToggleProps) {
  // 支持的所有语言
  const locales: Locale[] = ["en", "zh"] //"ja", "ko"
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Languages className="h-5 w-5" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {locales.map((locale) => (
          <DropdownMenuItem
            key={locale}
            onClick={() => onLocaleChange(locale)}
            className={currentLocale === locale ? "bg-accent font-bold" : ""}
          >
            <span className="mr-2">{localeFlags[locale]}</span>
            {localeNames[locale]}
            {currentLocale === locale && (
              <span className="ml-2 text-xs text-muted-foreground">(当前)</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}