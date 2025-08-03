import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { z } from "zod"
import { ArticleService, UpdateArticleInput } from "@/lib/services/article.service"

const updateArticleSchema = z.object({
  title: z.string().min(1).max(500).optional(),
  slug: z.string().min(1).max(500).optional(),
  excerpt: z.string().optional(),
  content: z.string().min(1).optional(),
  featured_image_url: z.string().url().optional(),
  category_id: z.number().int().positive().optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
  is_featured: z.boolean().optional(),
  read_time: z.number().int().positive().optional(),
  tags: z.array(z.string()).optional(),
})

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid article ID" }, { status: 400 })
    }

    const article = await ArticleService.getArticleById(id)

    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 })
    }

    return NextResponse.json(article)
  } catch (error) {
    console.error("Failed to fetch article:", error)
    return NextResponse.json({ error: "Failed to fetch article" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid article ID" }, { status: 400 })
    }

    // Authentication check using NextAuth
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = updateArticleSchema.parse(body) as UpdateArticleInput

    // Check if article exists and belongs to user (if not admin)
    const article = await ArticleService.getArticleById(id)
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 })
    }

    // Check if user is authorized to update this article
    if (session.user.role !== "admin" && session.user.role !== "editor" && article.author_id !== Number(session.user.id)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const result = await ArticleService.updateArticle(id, validatedData)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Failed to update article:", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid article ID" }, { status: 400 })
    }

    // Authentication check using NextAuth
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if article exists
    const article = await ArticleService.getArticleById(id)
    if (!article) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 })
    }

    // Check if user is authorized to delete this article
    if (session.user.role !== "admin" && session.user.role !== "editor" && article.author_id !== Number(session.user.id)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await ArticleService.deleteArticle(id)

    return NextResponse.json({ message: "Article deleted successfully" })
  } catch (error) {
    console.error("Failed to delete article:", error)
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 })
  }
}