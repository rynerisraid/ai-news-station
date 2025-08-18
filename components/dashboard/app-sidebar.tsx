"use client";

import * as React from "react";
import {
  BarChartIcon,
  FileTextIcon,
  FolderIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  SquareTerminal,
  UsersIcon,
  DatabaseIcon,
  HelpCircleIcon,
  type LucideIcon,
} from "lucide-react";

import { NavMain } from "@/components/dashboard/nav-main";
import { NavDocuments } from "@/components/dashboard/nav-documents";
import { NavUser } from "@/components/dashboard/nav-user";
import { NavSecondary } from "@/components/dashboard/nav-secondary";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// 定义数据类型
interface User {
  id: number;
  name: string;
  email: string;
  avatar_url: string | null;
  role?: string | null;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface NavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  items?: {
    title: string;
    url: string;
  }[];
}

// 定义侧边栏数据
const getSidebarData = (user: User, categories: Category[]) => {
  const navMain: NavItem[] = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboardIcon,
    },
    {
      title: "Data Warehouse",
      url: "#",
      icon: DatabaseIcon,
      items: [
        { title: "Meta data", url: "/dashboard/meta-data" },
        { title: "Data Source", url: "/dashboard/data-sources" },
        { title: "ETL task", url: "/dashboard/etl-tasks" },
      ],
    },
    {
      title: "Articles",
      url: "/dashboard/articles",
      icon: FileTextIcon,
      items: [
        {
          title: "All Articles",
          url: "/dashboard/articles",
        },
        {
          title: "Create Article",
          url: "/dashboard/articles/create",
        },
      ],
    },
    {
      title: "Categories",
      url: "/dashboard/categories",
      icon: FolderIcon,
    },
    {
      title: "Users",
      url: "/dashboard/users",
      icon: UsersIcon,
    },
    {
      title: "Analytics",
      url: "/dashboard/analytics",
      icon: BarChartIcon,
    },
  ];

  const navSecondary = [
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: SettingsIcon,
    },
    {
      title: "Help",
      url: "/dashboard/help",
      icon: HelpCircleIcon,
    },
  ];

  const documents = categories.map((category) => ({
    name: category.name,
    url: `/dashboard/categories/${category.slug}`,
    icon: FolderIcon,
  }));

  return {
    user: user || {
      name: "Guest",
      email: "guest@example.com",
      avatar_url: "/avatars/guest.jpg",
      role: "guest",
    },
    navMain,
    navSecondary,
    documents,
  };
};

export function AppSidebar({
  user,
  categories = [],
  ...props
}: {
  user: User;
  categories?: Category[];
} & React.ComponentProps<typeof Sidebar>) {
  const data = getSidebarData(user, categories);

  // 转换用户数据格式
  const navUserData = {
    name: data.user.name,
    email: data.user.email,
    avatar: data.user.avatar_url || "/avatars/default.png",
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5">
              <a href="/dashboard">
                <SquareTerminal className="h-5 w-5" />
                <span className="text-base font-semibold">数据平台</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavDocuments items={data.documents} /> */}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={navUserData} />
      </SidebarFooter>
    </Sidebar>
  );
}
