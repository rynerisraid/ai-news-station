import { db } from "@/lib/db";
import { categories, articles } from "@/lib/db/schema/articles";
import { users } from "@/lib/db/schema/users";
import { eq, count, sql } from "drizzle-orm";
import {
  BarChartIcon,
  FileTextIcon,
  FolderIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  SquareTerminal,
  UsersIcon,
  BookOpen,
  Bot,
  Frame,
  PieChart,
  Map,
  HelpCircleIcon,
  SearchIcon,
  PlusCircleIcon,
  MailIcon,
} from "lucide-react";

export class SidebarService {
  static async getSidebarData(userId: number) {
    try {
      // 获取用户信息
      const userResult = await db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          avatar_url: users.avatar_url,
          role: users.role,
        })
        .from(users)
        .where(eq(users.id, userId))
        .limit(1);

      const user = userResult[0] || null;

      // 获取分类列表
      const categoriesList = await db
        .select({
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
        })
        .from(categories)
        .where(eq(categories.is_active, true))
        .orderBy(categories.name);

      // 获取文章统计信息
      const articleStats = await db
        .select({
          status: articles.status,
          count: count().as("count"),
        })
        .from(articles)
        .groupBy(articles.status);

      return {
        user,
        categories: categoriesList,
        articleStats,
      };
    } catch (error) {
      console.error("Error fetching sidebar data:", error);
      throw error;
    }
  }

  static async getNavigationItems() {
    // 定义导航菜单项
    const navMain = [
      {
        title: "Dashboard",
        url: "/admin",
        icon: LayoutDashboardIcon,
      },
      {
        title: "Articles",
        url: "/admin/articles",
        icon: FileTextIcon,
        items: [
          {
            title: "All Articles",
            url: "/admin/articles",
          },
          {
            title: "Create Article",
            url: "/admin/articles/create",
          },
          {
            title: "Categories",
            url: "/admin/categories",
          },
        ],
      },
      {
        title: "Users",
        url: "/admin/users",
        icon: UsersIcon,
      },
      {
        title: "Analytics",
        url: "/admin/analytics",
        icon: BarChartIcon,
      },
      {
        title: "Settings",
        url: "/admin/settings",
        icon: SettingsIcon,
        items: [
          {
            title: "General",
            url: "/admin/settings/general",
          },
          {
            title: "SEO",
            url: "/admin/settings/seo",
          },
        ],
      },
    ];

    return navMain;
  }
}
