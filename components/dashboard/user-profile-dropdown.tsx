"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserIcon, LogOut, Settings, Shield } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "next-auth/react";

interface User {
  id: number | string;
  email: string;
  name: string;
  role: string;
  avatar_url?: string;
}

interface UserProfileDropdownProps {
  user: User;
}

export function UserProfileDropdown({ user }: UserProfileDropdownProps) {
  const router = useRouter();
  const t = useTranslations("navigation");

  const handleLogout = async () => {
    try {
      // 使用 NextAuth 的 signOut 方法
      await signOut({
        callbackUrl: "/", // 登出后重定向到首页
        redirect: true, // 执行重定向
      });
    } catch (error) {
      console.error("Logout failed:", error);
      // 如果 NextAuth 登出失败，仍然清理本地存储并重定向
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      router.push("/");
      router.refresh();
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name || "User"}
              className="rounded-full w-8 h-8 object-cover"
            />
          ) : (
            <UserIcon className="h-5 w-5" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-64 dark:bg-gray-800 dark:border-gray-700"
        align="end"
        forceMount
        sideOffset={8}>
        {/* 用户信息放在最顶部 */}
        <div className="flex items-center gap-3 p-3 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name || "User"}
              className="rounded-full w-10 h-10 object-cover"
            />
          ) : (
            <div className="flex items-center justify-center rounded-full w-10 h-10 bg-gray-200 dark:bg-gray-700">
              <UserIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </div>
          )}
          <div className="flex flex-col">
            <p className="font-medium text-sm text-gray-900 dark:text-white">
              {user.name || "Unnamed User"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user.email || "No email provided"}
            </p>
          </div>
        </div>

        <div className="py-1">
          <DropdownMenuItem asChild>
            <Link href="/dashboard" className="flex items-center">
              <Shield className="mr-2 h-4 w-4 dark:text-cyan-200/70" />
              <span className="dark:text-cyan-100">{t("admin")}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/profile" className="flex items-center">
              <UserIcon className="mr-2 h-4 w-4 dark:text-cyan-200/70" />
              <span className="dark:text-cyan-100">{t("profile")}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings" className="flex items-center">
              <Settings className="mr-2 h-4 w-4 dark:text-cyan-200/70" />
              <span className="dark:text-cyan-100">{t("settings")}</span>
            </Link>
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator className="dark:bg-gray-700" />

        <div className="py-1">
          <DropdownMenuItem
            onClick={handleLogout}
            className="flex items-center">
            <LogOut className="mr-2 h-4 w-4 dark:text-cyan-200/70" />
            <span className="dark:text-cyan-100">{t("logout")}</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
