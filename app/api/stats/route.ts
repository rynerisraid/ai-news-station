import { type NextRequest, NextResponse } from "next/server"
import { PrismaClient } from '@prisma/client'
import { auth } from "@/lib/auth"
import { withCache } from "@/lib/cache"
import { logger } from "@/lib/logger"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    // Authentication check using NextAuth
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!["admin", "editor"].includes(session.user.role as string)) {
      return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 })
    }

    // Get comprehensive statistics with caching
    const stats = await withCache(
      "admin-stats",
      async () => {
        const [
          articlesStats,
          usersStats,
          categoriesStats,
          commentsStats,
          subscribersStats,
          viewsStats,
          recentActivity,
        ] = await Promise.all([
          // Articles statistics
          prisma.$queryRaw`
            SELECT 
              COUNT(*) as total,
              COUNT(CASE WHEN status = 'published' THEN 1 END) as published,
              COUNT(CASE WHEN status = 'draft' THEN 1 END) as drafts,
              COUNT(CASE WHEN status = 'archived' THEN 1 END) as archived,
              COUNT(CASE WHEN is_featured = true THEN 1 END) as featured,
              COALESCE(SUM(views_count), 0) as total_views
            FROM articles
          ` as any,
          
          // Users statistics
          prisma.$queryRaw`
            SELECT 
              COUNT(*) as total,
              COUNT(CASE WHEN is_active = true THEN 1 END) as active,
              COUNT(CASE WHEN is_active = false THEN 1 END) as inactive,
              COUNT(CASE WHEN role = 'admin' THEN 1 END) as admins,
              COUNT(CASE WHEN role = 'editor' THEN 1 END) as editors,
              COUNT(CASE WHEN role = 'author' THEN 1 END) as authors,
              COUNT(CASE WHEN role = 'user' THEN 1 END) as users
            FROM users
          ` as any,
          
          // Categories statistics
          prisma.$queryRaw`
            SELECT 
              COUNT(*) as total,
              COUNT(CASE WHEN is_active = true THEN 1 END) as active,
              COUNT(CASE WHEN is_active = false THEN 1 END) as inactive
            FROM categories
          ` as any,
          
          // Comments statistics
          prisma.$queryRaw`
            SELECT 
              COUNT(*) as total,
              COUNT(CASE WHEN is_approved = true THEN 1 END) as approved,
              COUNT(CASE WHEN is_approved = false THEN 1 END) as pending
            FROM comments
          ` as any,
          
          // Newsletter subscribers statistics
          prisma.$queryRaw`
            SELECT 
              COUNT(*) as total,
              COUNT(CASE WHEN is_active = true THEN 1 END) as active,
              COUNT(CASE WHEN is_active = false THEN 1 END) as inactive
            FROM newsletter_subscriptions
          ` as any,
          
          // Views statistics (last 30 days)
          prisma.$queryRaw`
            SELECT 
              DATE(created_at) as date,
              SUM(views_count) as views
            FROM articles 
            WHERE created_at >= NOW() - INTERVAL '30 days'
            GROUP BY DATE(created_at)
            ORDER BY date
          ` as any,
          
          // Recent activity
          prisma.$queryRaw`
            SELECT 
              'article' as type,
              title as title,
              created_at as timestamp
            FROM articles 
            ORDER BY created_at DESC 
            LIMIT 5
            UNION ALL
            SELECT 
              'user' as type,
              name as title,
              created_at as timestamp
            FROM users 
            ORDER BY created_at DESC 
            LIMIT 5
            ORDER BY timestamp DESC
            LIMIT 10
          ` as any
        ])

        return {
          articles: articlesStats[0],
          users: usersStats[0],
          categories: categoriesStats[0],
          comments: commentsStats[0],
          subscribers: subscribersStats[0],
          views: viewsStats,
          recentActivity: recentActivity,
        }
      },
      300 // Cache for 5 minutes
    )

    await prisma.$disconnect()

    return NextResponse.json(stats)
  } catch (error) {
    logger.error("Failed to fetch stats:", error)
    return NextResponse.json({ error: "Failed to fetch statistics" }, { status: 500 })
  }
}