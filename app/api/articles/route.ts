import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/nextauth";
import { z } from "zod";
import {
  ArticleService,
  CreateArticleInput,
} from "@/lib/services/article.service";

const createArticleSchema = z.object({
  title: z.string().min(1).max(500),
  slug: z.string().min(1).max(500),
  excerpt: z.string().optional(),
  content: z.string().min(1),
  featured_image_url: z.string().url().optional(),
  category_id: z.number().int().positive(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  is_featured: z.boolean().default(false),
  read_time: z.number().int().positive().default(5),
  tags: z.array(z.string()).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;
    const categoryId = searchParams.get("category_id");
    const status = searchParams.get("status");
    const isFeatured = searchParams.get("is_featured");

    const filters: any = {
      page,
      limit,
    };

    if (categoryId) {
      filters.category_id = Number(categoryId);
    }

    if (status) {
      filters.status = status;
    }

    if (isFeatured) {
      filters.is_featured = isFeatured === "true";
    }

    const result = await ArticleService.getArticles(filters);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to fetch articles:", error);
    return NextResponse.json(
      { error: "Failed to fetch articles" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Authentication check using NextAuth
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createArticleSchema.parse(body) as CreateArticleInput;

    const result = await ArticleService.createArticle({
      ...validatedData,
      author_id: Number(session.user.id),
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Failed to create article:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create article" },
      { status: 500 }
    );
  }
}
