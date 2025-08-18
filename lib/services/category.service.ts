import { db } from "@/lib/db";
import { categories, articles } from "@/lib/db/schema/articles";
import { eq, count, desc, sql } from "drizzle-orm";

export interface CreateCategoryInput {
  name: string;
  slug: string;
  description?: string;
  color?: string;
  is_active?: boolean;
}

export interface UpdateCategoryInput {
  name?: string;
  slug?: string;
  description?: string;
  color?: string;
  is_active?: boolean;
}

export class CategoryService {
  static async getAllCategories(includeStats: boolean = false) {
    if (includeStats) {
      const result = await db
        .select({
          categories,
          articlesCount: count(articles.id).as("articles_count"),
        })
        .from(categories)
        .leftJoin(articles, eq(categories.id, articles.category_id))
        .where(eq(categories.is_active, true))
        .groupBy(categories.id)
        .orderBy(categories.name);

      return result.map((item) => ({
        ...item.categories,
        articles_count: item.articlesCount,
      }));
    } else {
      return await db
        .select()
        .from(categories)
        .where(eq(categories.is_active, true))
        .orderBy(categories.name);
    }
  }

  static async getCategoryById(id: number) {
    const result = await db
      .select()
      .from(categories)
      .where(eq(categories.id, id))
      .limit(1);
    return result[0] || null;
  }

  static async getCategoryBySlug(slug: string) {
    const result = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, slug))
      .limit(1);
    return result[0] || null;
  }

  static async createCategory(data: CreateCategoryInput) {
    const result = await db
      .insert(categories)
      .values({
        name: data.name,
        slug: data.slug,
        description: data.description,
        color: data.color || "#000000",
        is_active: data.is_active !== undefined ? data.is_active : true,
      })
      .returning();

    return result[0];
  }

  static async updateCategory(id: number, data: UpdateCategoryInput) {
    const result = await db
      .update(categories)
      .set({
        name: data.name,
        slug: data.slug,
        description: data.description,
        color: data.color,
        is_active: data.is_active,
        updated_at: new Date(),
      })
      .where(eq(categories.id, id))
      .returning();

    return result[0];
  }

  static async deleteCategory(id: number) {
    const result = await db
      .delete(categories)
      .where(eq(categories.id, id))
      .returning();
    return result[0];
  }
}
