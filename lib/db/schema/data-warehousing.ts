import { 
    pgTable, 
    serial, 
    varchar, 
    text, 
    boolean, 
    timestamp, 
    foreignKey, 
    index, 
    integer 
} from 'drizzle-orm/pg-core';

// Data sources table
export const data_sources = pgTable('data_sources', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull().unique(),
    type: varchar('type', { length: 50 }).default('postgresql'),
    description: text('description'),
    host: varchar('host', { length: 255 }).notNull(),
    port: integer('port').notNull(),
    database_name: varchar('database_name', { length: 255 }).notNull(),
    username: varchar('username', { length: 255 }),
    password: varchar('password', { length: 255 }),
    ssl: boolean('ssl').default(false),
    api_key: varchar('api_key', { length: 255 }),
    api_secret: varchar('api_secret', { length: 255 }),
    is_active: boolean('is_active').default(true),
    created_at: timestamp('created_at').defaultNow(),
    updated_at: timestamp('updated_at').defaultNow(),
});
