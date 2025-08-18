// 确保只在服务器端导入和使用数据库连接
if (typeof window !== "undefined") {
  throw new Error("Database operations are only allowed on the server side");
}

import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

// 使用连接池而不是直接连接
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);