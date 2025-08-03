export interface User {
  id: number
  email: string
  name: string
  role: string
  is_active: boolean
}

export interface Article {
  id: number
  title: string
  status: string
  category_name: string
  author_name: string
  views_count: number
  created_at: string
}

export interface Category {
  id: number
  name: string
  description: string
  article_count: number
}

// 模拟统计数据
export const mockStats = {
  totalArticles: 128,
  totalUsers: 523,
  totalCategories: 12,
  totalSubscribers: 2450,
}

// 模拟文章数据
export const mockArticles: Article[] = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence in News Media",
    status: "published",
    category_name: "Technology",
    author_name: "John Doe",
    views_count: 1240,
    created_at: "2023-06-15",
  },
  {
    id: 2,
    title: "Climate Change: A Global Perspective",
    status: "published",
    category_name: "Environment",
    author_name: "Jane Smith",
    views_count: 980,
    created_at: "2023-06-10",
  },
  {
    id: 3,
    title: "The Rise of Quantum Computing",
    status: "draft",
    category_name: "Technology",
    author_name: "Robert Johnson",
    views_count: 0,
    created_at: "2023-06-05",
  },
]

// 模拟分类数据
export const mockCategories: Category[] = [
  {
    id: 1,
    name: "Technology",
    description: "Latest tech news and updates",
    article_count: 42,
  },
  {
    id: 2,
    name: "Environment",
    description: "Climate and environmental issues",
    article_count: 28,
  },
  {
    id: 3,
    name: "Politics",
    description: "Political news and analysis",
    article_count: 35,
  },
]

// 模拟用户数据
export const mockUsers: User[] = [
  {
    id: 1,
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
    is_active: true,
  },
  {
    id: 2,
    email: "editor@example.com",
    name: "Editor User",
    role: "editor",
    is_active: true,
  },
  {
    id: 3,
    email: "writer@example.com",
    name: "Writer User",
    role: "writer",
    is_active: false,
  },
]

// 用于创建文章的模拟分类数据
export const mockCategoriesForCreate = [
  { id: 1, name: "Technology" },
  { id: 2, name: "Environment" },
  { id: 3, name: "Politics" },
  { id: 4, name: "Health" },
  { id: 5, name: "Business" },
]