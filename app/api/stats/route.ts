import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { auth } from "@/lib/auth/nextauth"
import { withCache } from "@/lib/cache"
import { logger } from "@/lib/logger"
import { articles, users, categories, comments, newsletter_subscriptions } from "@/lib/db/schema"
import { sql, count, sum, eq, and, caseFn } from "drizzle-orm"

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
        ] = await Promise.all([
          // Articles statistics
          db.select({
            total: count(),
            published: count(caseFn().when(eq(articles.status, 'published')).then(articles.id)),
            drafts: count(caseFn().when(eq(articles.status, 'draft')).then(articles.id)),
            archived: count(caseFn().when(eq(articles.status, 'archived')).then(articles.id)),
            featured: count(caseFn().when(eq(articles.is_featured, true)).then(articles.id)),
            total_views: sum(articles.views_count),
          }).from(articles),
          
          // Users statistics
          db.select({
            total: count(),
            active: count(caseFn().when(eq(users.is_active, true)).then(users.id)),
            inactive: count(caseFn().when(eq(users.is_active, false)).then(users.id)),
            admins: count(caseFn().when(eq(users.role, 'admin')).then(users.id)),
            editors: count(caseFn().when(eq(users.role, 'editor')).then(users.id)),
            authors: count(caseFn().when(eq(users.role, 'author')).then(users.id)),
            users: count(caseFn().when(eq(users.role, 'user')).then(users.id)),
          }).from(users),
          
          // Categories statistics
          db.select({
            total: count(),
            active: count(caseFn().when(eq(categories.is_active, true)).then(categories.id)),
            inactive: count(caseFn().when(eq(categories.is_active, false)).then(categories.id)),
          }).from(categories),
          
          // Comments statistics
          db.select({
            total: count(),
            approved: count(caseFn().when(eq(comments.is_approved, true)).then(comments.id)),
            pending: count(caseFn().when(eq(comments.is_approved, false)).then(comments.id)),
          }).from(comments),
          
          // Newsletter subscribers statistics
          db.select({
            total: count(),
            active: count(caseFn().when(eq(newsletter_subscriptions.is_active, true)).then(newsletter_subscriptions.id)),
            inactive: count(caseFn().when(eq(newsletter_subscriptions.is_active, false)).then(newsletter_subscriptions.id)),
          }).from(newsletter_subscriptions),
          
          // Views statistics (simplified)
          db.select({
            total_views: sum(articles.views_count),
          }).from(articles),
        ])

        return {
          articles: articlesStats[0],
          users: usersStats[0],
          categories: categoriesStats[0],
          comments: commentsStats[0],
          subscribers: subscribersStats[0],
          views: viewsStats[0],
        }
      },
      300 // Cache for 5 minutes
    )


    return NextResponse.json(stats)
  } catch (error) {
    logger.error("Failed to fetch stats:", error)
    return NextResponse.json({ error: "Failed to fetch statistics" }, { status: 500 })
  }
}