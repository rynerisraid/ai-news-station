import { pgTable, serial, varchar, text, integer, boolean, timestamp, primaryKey, foreignKey, index, unique } from 'drizzle-orm/pg-core';
import { users } from './users';
import { articles } from './articles';

// Bookmarks table
export const bookmarks = pgTable('bookmarks', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  article_id: integer('article_id').notNull().references(() => articles.id, { onDelete: 'cascade' }),
  created_at: timestamp('created_at').defaultNow(),
}, (table) => [
    unique().on(table.user_id, table.article_id),
    index('bookmarks_user_idx').on(table.user_id),
]);

// Newsletter subscriptions table
export const subscriptions = pgTable('subscriptions', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  is_active: boolean('is_active').default(true),
  subscribed_at: timestamp('subscribed_at').defaultNow(),
  unsubscribed_at: timestamp('unsubscribed_at'),
  created_at: timestamp('created_at').defaultNow(),
});