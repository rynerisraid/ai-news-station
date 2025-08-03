"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Overview } from "@/components/dashboard/overview"
import { Articles } from "@/components/dashboard/articles"
import { CreateArticle } from "@/components/dashboard/create-article"
import { Categories } from "@/components/dashboard/categories"
import { Users } from "@/components/dashboard/users"
import { SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { useRouter } from "next/navigation"
import { 
  mockStats, 
  mockArticles, 
  mockCategories, 
  mockUsers, 
  mockCategoriesForCreate,
  type User,
  type Article,
  type Category
} from "@/components/dashboard/mock-data"

export default function AdminPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [newArticle, setNewArticle] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category_id: "",
    status: "draft",
    is_featured: false,
    read_time: 5,
  })

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/auth/me")
      
      if (!response.ok) {
        router.push("/login")
        return
      }

      const data = await response.json()
      if (data.user.role !== "admin" && data.user.role !== "editor") {
        router.push("/")
        return
      }

      setUser(data.user)
    } catch (error) {
      console.error("Auth check failed:", error)
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      // 获取当前的认证token
      const tokenResponse = await fetch("/api/auth/me");
      if (!tokenResponse.ok) {
        throw new Error("Failed to get auth token");
      }
      
      const tokenData = await tokenResponse.json();
      
      // 调用自定义登出API
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${tokenData.token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }
      
      // 清除客户端的认证信息
      document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      document.cookie = "user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      router.push("/login")
    }
  }

  const handleDeleteArticle = (id: number) => {
    console.log("Delete article", id)
    // 这里应该调用实际的删除文章逻辑
  }

  const handleArticleChange = (article: any) => {
    setNewArticle(article)
  }

  const handleCreateArticle = () => {
    console.log("Create article", newArticle)
    // 这里应该调用实际的创建文章逻辑
    // 重置表单
    setNewArticle({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category_id: "",
      status: "draft",
      is_featured: false,
      read_time: 5,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gray-50">
        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <DashboardHeader username={user.name} onLogout={handleLogout} />
          
          <main className="flex-1 overflow-auto p-6">
            {activeTab === "dashboard" && (
              <Overview 
                stats={mockStats} 
                articles={mockArticles} 
                categories={mockCategories} 
              />
            )}
            
            {activeTab === "articles" && (
              <Articles 
                articles={mockArticles} 
                onDeleteArticle={handleDeleteArticle} 
              />
            )}
            
            {activeTab === "create" && (
              <CreateArticle
                newArticle={newArticle}
                categories={mockCategoriesForCreate}
                onArticleChange={handleArticleChange}
                onCreateArticle={handleCreateArticle}
              />
            )}
            
            {activeTab === "categories" && (
              <Categories categories={mockCategories} />
            )}
            
            {activeTab === "users" && (
              <Users users={mockUsers} />
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}