import { pgTable, serial, varchar, text, integer, boolean, timestamp, primaryKey, foreignKey, index } from 'drizzle-orm/pg-core';
import { users } from './users';

// Categories table
export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  description: text('description'),
  color: varchar('color', { length: 7 }).default('#000000'),
  is_active: boolean('is_active').default(true),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow(),
});

// Articles table
export const articles = pgTable('articles', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 500 }).notNull(),
  slug: varchar('slug', { length: 500 }).notNull().unique(),
  excerpt: text('excerpt'),
  content: text('content').notNull(),
  featured_image_url: text('featured_image_url'),
  category_id: integer('category_id').references(() => categories.id),
  author_id: integer('author_id').references(() => users.id),
  status: varchar('status', { length: 20 }).default('draft'),
  is_featured: boolean('is_featured').default(false),
  read_time: integer('read_time').default(5),
  views_count: integer('views_count').default(0),
  published_at: timestamp('published_at'),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow(),
}, (table) => [
    index('articles_status_idx').on(table.status),
    index('articles_category_idx').on(table.category_id),
    index('articles_author_idx').on(table.author_id),
    index('articles_published_idx').on(table.published_at),
    index('articles_featured_idx').on(table.is_featured),
]);

// Tags table
export const tags = pgTable('tags', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  created_at: timestamp('created_at').defaultNow(),
});

// Article tags junction table
export const article_tags = pgTable('article_tags', {
  article_id: integer('article_id').notNull().references(() => articles.id, { onDelete: 'cascade' }),
  tag_id: integer('tag_id').notNull().references(() => tags.id, { onDelete: 'cascade' }),
}, (table) => [
    primaryKey({ columns: [table.article_id, table.tag_id] })
]);



// Comments table
export const comments:any = pgTable('comments', {
    id: serial('id').primaryKey(),
    article_id: integer('article_id').references(() => articles.id, { onDelete: 'cascade' }),
    user_id: integer('user_id').references(() => users.id),
    parent_id: integer('parent_id').references(()=> comments.id),
    content: text('content').notNull(),
    is_approved: boolean('is_approved').default(false),
    created_at: timestamp('created_at').defaultNow(),
    updated_at: timestamp('updated_at').defaultNow(),
  }, (table) => [
    index('comments_article_idx').on(table.article_id)
]);
  