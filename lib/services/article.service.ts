import { db } from "@/lib/db";
import { articles, categories } from "@/lib/db/schema/articles";
import { users } from "@/lib/db/schema/users";
import { eq, desc, and, like, count, sql } from "drizzle-orm";

export interface CreateArticleInput {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featured_image_url?: string;
  category_id?: number;
  author_id?: number;
  status?: string;
  is_featured?: boolean;
  read_time?: number;
  tags?: string[];
}

export interface UpdateArticleInput {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  featured_image_url?: string;
  category_id?: number;
  status?: string;
  is_featured?: boolean;
  read_time?: number;
  tags?: string[];
}

export interface GetArticlesFilter {
  page?: number;
  limit?: number;
  status?: string;
  categoryId?: number;
  search?: string;
}

export class ArticleService {
  static async getArticles(filter: GetArticlesFilter = {}) {
    const { page = 1, limit = 10, status, categoryId, search } = filter;
    const offset = (page - 1) * limit;

    // 构建查询条件
    const conditions = [];
    if (status) {
      conditions.push(eq(articles.status, status));
    }
    if (categoryId) {
      conditions.push(eq(articles.category_id, categoryId));
    }

    const whereCondition = and(
      ...conditions,
      search ? like(articles.title, `%${search}%`) : undefined
    );

    // 执行查询
    const [articlesResult, countResult] = await Promise.all([
      db
        .select({
          articles,
          categories,
          users: {
            id: users.id,
            name: users.name,
            email: users.email,
            avatar_url: users.avatar_url,
          },
        })
        .from(articles)
        .leftJoin(categories, eq(articles.category_id, categories.id))
        .leftJoin(users, eq(articles.author_id, users.id))
        .where(whereCondition)
        .orderBy(desc(articles.created_at))
        .limit(limit)
        .offset(offset),

      db
        .select({
          count: count(),
        })
        .from(articles)
        .where(whereCondition),
    ]);

    // 转换结果格式
    const formattedArticles = articlesResult.map((result) => ({
      ...result.articles,
      category: result.categories || null,
      author: result.users || null,
    }));

    return {
      articles: formattedArticles,
      pagination: {
        page,
        limit,
        total: countResult[0].count,
        totalPages: Math.ceil(countResult[0].count / limit),
      },
    };
  }

  static async getArticleById(id: number) {
    const result = await db
      .select()
      .from(articles)
      .leftJoin(categories, eq(articles.category_id, categories.id))
      .leftJoin(users, eq(articles.author_id, users.id))
      .where(eq(articles.id, id))
      .limit(1);

    if (result.length === 0) return null;

    const article = result[0].articles;
    return {
      ...article,
      category: result[0].categories || null,
      author: result[0].users
        ? {
            id: result[0].users.id,
            name: result[0].users.name,
            email: result[0].users.email,
            avatar_url: result[0].users.avatar_url,
          }
        : null,
    };
  }

  static async getArticleBySlug(slug: string) {
    const result = await db
      .select()
      .from(articles)
      .leftJoin(categories, eq(articles.category_id, categories.id))
      .leftJoin(users, eq(articles.author_id, users.id))
      .where(eq(articles.slug, slug))
      .limit(1);

    if (result.length === 0) return null;

    const article = result[0].articles;
    return {
      ...article,
      category: result[0].categories || null,
      author: result[0].users
        ? {
            id: result[0].users.id,
            name: result[0].users.name,
            email: result[0].users.email,
            avatar_url: result[0].users.avatar_url,
          }
        : null,
    };
  }

  static async createArticle(data: CreateArticleInput) {
    const result = await db
      .insert(articles)
      .values({
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        featured_image_url: data.featured_image_url,
        category_id: data.category_id,
        author_id: data.author_id,
        status: data.status || "draft",
        is_featured: data.is_featured || false,
        read_time: data.read_time || 5,
        published_at: data.status === "published" ? new Date() : undefined,
      })
      .returning();

    // 获取完整文章信息（包括关联的分类和作者）
    return await this.getArticleById(result[0].id);
  }

  static async updateArticle(id: number, data: UpdateArticleInput) {
    // Check if status is being changed to published
    let published_at: Date | undefined | null = undefined;
    if (data.status) {
      const currentArticle = await this.getArticleById(id);

      if (
        currentArticle &&
        currentArticle.status !== "published" &&
        data.status === "published"
      ) {
        published_at = new Date();
      }
    }

    const result = await db
      .update(articles)
      .set({
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        featured_image_url: data.featured_image_url,
        category_id: data.category_id,
        status: data.status,
        is_featured: data.is_featured,
        read_time: data.read_time,
        published_at,
        updated_at: new Date(),
      })
      .where(eq(articles.id, id))
      .returning();

    // 获取完整文章信息（包括关联的分类和作者）
    return await this.getArticleById(result[0].id);
  }
}