"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { 
  LayoutDashboard, 
  FileText, 
  Pencil, 
  Tags, 
  User,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
  ChevronDown,
  Menu,
  X
} from "lucide-react"
import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const sidebarItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    value: "dashboard",
  },
  {
    title: "Articles",
    icon: FileText,
    value: "articles",
    subItems: [
      { title: "All Articles", value: "all-articles" },
      { title: "Drafts", value: "drafts" },
      { title: "Published", value: "published" },
    ]
  },
  {
    title: "Create Article",
    icon: Pencil,
    value: "create",
  },
  {
    title: "Categories",
    icon: Tags,
    value: "categories",
  },
  {
    title: "Users",
    icon: User,
    value: "users",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    value: "analytics",
  },
  {
    title: "Settings",
    icon: Settings,
    value: "settings",
    subItems: [
      { title: "General", value: "general-settings" },
      { title: "SEO", value: "seo-settings" },
      { title: "Permissions", value: "permissions" },
    ]
  },
]

interface User {
  id: number | string
  email: string
  name: string
  role: string
  avatar_url?: string
}

interface DashboardSidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  user: User
  onLogout: () => void
}

export function DashboardSidebar({ activeTab, setActiveTab, user, onLogout }: DashboardSidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    articles: false,
    settings: false
  })

  const toggleExpand = (value: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [value]: !prev[value]
    }))
  }

  return (
    <Sidebar className="border-r flex flex-col h-full">
      {/* Sidebar Header - Logo区域 */}
      <SidebarHeader className="border-b p-4 flex items-center gap-2">
        <div className="flex items-center gap-2">
          <div className="bg-primary w-8 h-8 rounded-md flex items-center justify-center">
            <FileText className="text-primary-foreground h-5 w-5" />
          </div>
          <div className="font-bold text-lg whitespace-nowrap overflow-hidden">
            <span className="truncate">AI News Station</span>
          </div>
        </div>
      </SidebarHeader>

      {/* Sidebar Content - 主要导航内容 */}
      <SidebarContent className="flex-1 overflow-y-auto">
        <SidebarGroup>
          <SidebarGroupLabel>Admin Panel</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item) => (
                <SidebarMenuItem key={item.value}>
                  {item.subItems ? (
                    <>
                      <SidebarMenuButton
                        onClick={() => toggleExpand(item.value)}
                        isActive={activeTab === item.value}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        <ChevronRight className={`ml-auto h-4 w-4 transition-transform ${expandedItems[item.value] ? 'rotate-90' : ''}`} />
                      </SidebarMenuButton>
                      {expandedItems[item.value] && (
                        <SidebarMenuSub>
                          {item.subItems.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.value}>
                              <SidebarMenuSubButton
                                onClick={() => setActiveTab(subItem.value)}
                                isActive={activeTab === subItem.value}
                              >
                                <span>{subItem.title}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </>
                  ) : (
                    <SidebarMenuButton
                      isActive={activeTab === item.value}
                      onClick={() => setActiveTab(item.value)}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Sidebar Footer - 用户信息区域 */}
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.avatar_url || undefined} />
                <AvatarFallback>
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col flex-1 overflow-hidden">
                <span className="text-sm font-medium truncate">{user?.name || "Unnamed User"}</span>
                <span className="text-xs text-muted-foreground truncate">{user?.email || "No email"}</span>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={onLogout}>
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}