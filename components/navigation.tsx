"use client";

import type React from "react";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  UserIcon,
  LogOut,
  Settings,
  Shield,
  BarChart3,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserProfileDropdown } from "@/components/dashboard/user-profile-dropdown";
import { ThemeToggleSimple } from "@/components/theme-toggle-simple";
import { LanguageToggle } from "@/components/language-toggle";
import type { Locale } from "@/lib/i18n";
import { locales } from "@/lib/i18n";
import { useSession } from "next-auth/react";

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  avatar_url?: string;
}

interface NavigationProps {
  className?: string;
}

export default function Navigation({ className }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [locale, setLocale] = useState<Locale>("zh"); // 默认设置为中文

  const { data: session, status } = useSession();

  const [scrolled, setScrolled] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("navigation");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { key: "technology", href: "/category/technology" },
    { key: "research", href: "/category/research" },
    { key: "business", href: "/category/business" },
    { key: "healthcare", href: "/category/healthcare" },
    { key: "ethics", href: "/category/ethics" },
    { key: "startups", href: "/category/startups" },
  ];

  useEffect(() => {
    // 从URL路径中提取当前语言
    const pathLocale = pathname.split("/")[1];
    if (locales.includes(pathLocale as Locale)) {
      setLocale(pathLocale as Locale);
    } else {
      // 如果URL中没有有效的语言标识，则从cookie或默认值中获取
      const cookieLocale =
        (document.cookie
          .split("; ")
          .find((row) => row.startsWith("NEXT_LOCALE="))
          ?.split("=")[1] as Locale) || "zh";

      setLocale(locales.includes(cookieLocale) ? cookieLocale : "zh");
    }
  }, [pathname]);

  // 只在组件挂载时检查一次认证状态，避免每次路径变化都请求
  useEffect(() => {
    // Check user authentication status
    const checkAuth = async () => {
      try {
        // 从 session 获取用户信息
        const response = await fetch("/api/auth/me");
        if (response.ok) {
          const session = await response.json();
          if (session?.user) {
            setUser({
              id: typeof session.user.id === 'string' ? parseInt(session.user.id) : session.user.id,
              email: session.user.email,
              name: session.user.name,
              role: session.user.role,
              avatar_url: session.user.image || undefined
            });
          }
        }
      } catch (error) {
        console.error("Auth check failed:", error);
      }
    };

    checkAuth();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const toggleLanguage = (newLocale: Locale) => {
    // 更新本地状态
    setLocale(newLocale);

    // 设置cookie
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;

    // 获取当前路径，但去掉现有的locale前缀
    let pathWithoutLocale = pathname;
    locales.forEach((locale) => {
      if (pathWithoutLocale.startsWith(`/${locale}/`)) {
        pathWithoutLocale = pathWithoutLocale.substring(`/${locale}`.length);
      } else if (pathWithoutLocale === `/${locale}`) {
        pathWithoutLocale = "/";
      }
    });

    // 构造新的URL，添加新的locale前缀
    const newPath = `/${newLocale}${pathWithoutLocale}`;

    // 使用replace而不是push来避免浏览器历史记录中的重复条目
    router.replace(newPath);
  };

  return (
    <header
      className={`border-b ${className || ""} ${scrolled ? "shadow-sm" : ""}`}>
      <div className="px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
            <span className="sr-only">Toggle menu</span>
          </Button>

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <BarChart3 className="h-6 w-6" />
            <span className="font-bold text-xl">AI Data</span>
          </Link>

          {/* Desktop Navigation - Horizontal layout */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:text-primary dark:hover:text-cyan-300">
              {t("home")}
            </Link>

            {/* Categories as individual links instead of dropdown */}
            {categories.map((category) => (
              <Link
                key={category.key}
                href={category.href}
                className="text-sm font-medium transition-colors hover:text-primary dark:hover:text-cyan-300">
                {t(category.key)}
              </Link>
            ))}
          </nav>

          {/* Search, Theme Toggle, Language Toggle and User Menu */}
          <div className="flex items-center space-x-2">
            {/* Desktop Search */}
            <div className="hidden md:block">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="search"
                  placeholder={t("searchShort")}
                  className="w-64 pl-8 pr-4 text-sm dark:bg-gray-800 dark:text-cyan-100 dark:placeholder-cyan-200/70 dark:border-gray-700"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground dark:text-cyan-200/70" />
              </form>
            </div>

            {/* Mobile Search Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>

            <ThemeToggleSimple />
            <LanguageToggle
              currentLocale={locale}
              onLocaleChange={toggleLanguage}
            />
            {user ? (
              <UserProfileDropdown user={user} />
            ) : (
              <nav className="hidden md:flex items-center space-x-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">{t("login")}</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/register">{t("register")}</Link>
                </Button>
              </nav>
            )}
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t dark:border-gray-700 py-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-sm font-medium transition-colors hover:text-primary dark:hover:text-cyan-300"
                onClick={() => setIsMenuOpen(false)}>
                {t("home")}
              </Link>

              {/* Mobile Categories */}
              {categories.map((category) => (
                <Link
                  key={category.key}
                  href={category.href}
                  className="text-sm font-medium transition-colors hover:text-primary dark:hover:text-cyan-300"
                  onClick={() => setIsMenuOpen(false)}>
                  {t(category.key)}
                </Link>
              ))}

              {!user && (
                <div className="flex space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    asChild>
                    <Link href="/login">{t("login")}</Link>
                  </Button>
                  <Button size="sm" className="flex-1" asChild>
                    <Link href="/register">{t("register")}</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="md:hidden py-4 border-t dark:border-gray-700">
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="search"
                placeholder={t("searchShort")}
                className="w-full pl-8 pr-4 text-sm dark:bg-gray-800 dark:text-cyan-100 dark:placeholder-cyan-200/70 dark:border-gray-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground dark:text-cyan-200/70" />
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
