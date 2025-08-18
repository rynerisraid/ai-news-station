import { z } from "zod";

// Common validation schemas
export const emailSchema = z.string().email("Invalid email address");
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "Password must contain at least one uppercase letter, one lowercase letter, and one number"
  );

export const slugSchema = z
  .string()
  .min(1)
  .max(500)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must contain only lowercase letters, numbers, and hyphens"
  );

// User validation schemas
export const createUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  role: z.enum(["admin", "editor", "author", "user"]).default("user"),
});

export const updateUserSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  avatar_url: z.string().url().optional(),
  role: z.enum(["admin", "editor", "author", "user"]).optional(),
  is_active: z.boolean().optional(),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

// Article validation schemas
export const createArticleSchema = z.object({
  title: z.string().min(1, "Title is required").max(500),
  slug: slugSchema,
  excerpt: z.string().max(1000).optional(),
  content: z.string().min(1, "Content is required"),
  featured_image_url: z.string().url().optional(),
  category_id: z.number().int().positive("Category is required"),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  is_featured: z.boolean().default(false),
  read_time: z.number().int().positive().default(5),
  tags: z.array(z.string().min(1).max(50)).max(10).optional(),
  meta_title: z.string().max(60).optional(),
  meta_description: z.string().max(160).optional(),
});

export const updateArticleSchema = createArticleSchema.partial();

export const articleQuerySchema = z.object({
  page: z
    .string()
    .transform(Number)
    .pipe(z.number().int().positive())
    .default("1"),
  limit: z
    .string()
    .transform(Number)
    .pipe(z.number().int().positive().max(100))
    .default("10"),
  category: z.string().optional(),
  status: z.enum(["draft", "published", "archived"]).default("published"),
  featured: z.enum(["true", "false"]).optional(),
  search: z.string().optional(),
  author: z.string().optional(),
  tag: z.string().optional(),
  sort: z
    .enum(["created_at", "published_at", "views_count", "title"])
    .default("published_at"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

// Category validation schemas
export const createCategorySchema = z.object({
  name: z.string().min(1).max(100),
  slug: slugSchema,
  description: z.string().max(500).optional(),
  color: z
    .string()
    .regex(/^#[0-9A-F]{6}$/i, "Invalid color format")
    .default("#000000"),
  is_active: z.boolean().default(true),
  meta_title: z.string().max(60).optional(),
  meta_description: z.string().max(160).optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

// Comment validation schemas
export const createCommentSchema = z.object({
  article_id: z.number().int().positive(),
  parent_id: z.number().int().positive().optional(),
  content: z.string().min(1, "Comment content is required").max(1000),
});

export const updateCommentSchema = z.object({
  content: z.string().min(1).max(1000).optional(),
  is_approved: z.boolean().optional(),
});

// Newsletter validation schemas
export const newsletterSubscribeSchema = z.object({
  email: emailSchema,
});

// File upload validation
export const fileUploadSchema = z.object({
  filename: z.string().min(1),
  mimetype: z
    .string()
    .regex(/^image\/(jpeg|jpg|png|gif|webp)$/, "Only image files are allowed"),
  size: z.number().max(5 * 1024 * 1024, "File size must be less than 5MB"),
});

// Search validation
export const searchQuerySchema = z.object({
  q: z.string().min(1, "Search query is required").max(100),
  type: z.enum(["articles", "users", "categories", "all"]).default("articles"),
  page: z
    .string()
    .transform(Number)
    .pipe(z.number().int().positive())
    .default("1"),
  limit: z
    .string()
    .transform(Number)
    .pipe(z.number().int().positive().max(50))
    .default("10"),
});

// Validation middleware
export function validateBody<T>(schema: z.ZodSchema<T>) {
  return (data: unknown): T => {
    try {
      return schema.parse(data);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new Error(
          `Validation error: ${error.errors.map((e) => e.message).join(", ")}`
        );
      }
      throw error;
    }
  };
}

export function validateQuery<T>(schema: z.ZodSchema<T>) {
  return (query: Record<string, string>): T => {
    try {
      return schema.parse(query);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new Error(
          `Query validation error: ${error.errors
            .map((e) => e.message)
            .join(", ")}`
        );
      }
      throw error;
    }
  };
}
