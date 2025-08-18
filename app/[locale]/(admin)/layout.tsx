import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/nextauth";
import { getTranslations, defaultLocale } from "@/lib/i18n";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { SiteHeader } from "@/components/dashboard/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { CategoryService } from "@/lib/services/category.service";
import { UserService } from "@/lib/services/user.service";

export const metadata = {
  title: "Admin Dashboard",
  description: "Admin dashboard for AI Data Platform",
};

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params?: Promise<{ locale?: string }>;
}) {
  const session = (await auth()) as unknown as {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  } | null;

  // Await params before accessing locale
  const { locale: localeParam } = (await params) || {};
  const locale = localeParam || defaultLocale;
  const messages = await getTranslations(locale);

  // 检查用户认证状态
  if (!session?.user) {
    redirect("/login");
  }

  // 获取用户详细信息
  const userId = parseInt(session.user.id);
  const user = await UserService.getUserById(userId);

  // 获取分类列表
  const categories = await CategoryService.getAllCategories();

  return (
    <div className="flex h-full">
      <SidebarProvider>
        <AppSidebar user={user} categories={categories} variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <div className="flex flex-col">
            <main className="flex-1">{children}</main>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
