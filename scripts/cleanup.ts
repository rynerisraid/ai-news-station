import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { sql } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';

async function cleanup() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/ainews',
  });
  
  const db = drizzle(pool);

  try {
    console.log("Starting cleanup process...");
    
    // Clean up old database logs and unused data
    console.log("Cleaning up old data...");
    
    // Remove old articles (older than 2 years) - just as an example
    const twoYearsAgo = new Date();
    twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);
    
    const deletedArticlesResult = await db.execute(
      sql`DELETE FROM articles WHERE created_at < ${twoYearsAgo}`
    );
    
    console.log(`Deleted ${deletedArticlesResult.rowCount} old articles`);
    
    // Clean up unverified users (older than 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const deletedUsersResult = await db.execute(
      sql`DELETE FROM users WHERE is_active = false AND created_at < ${thirtyDaysAgo}`
    );
    
    console.log(`Deleted ${deletedUsersResult.rowCount} unverified users`);
    
    // Clean up old cache files
    const cacheDir = path.join(__dirname, '../cache');
    if (fs.existsSync(cacheDir)) {
      const files = fs.readdirSync(cacheDir);
      let deletedFiles = 0;
      
      for (const file of files) {
        const filePath = path.join(cacheDir, file);
        const stats = fs.statSync(filePath);
        
        if (stats.mtime < thirtyDaysAgo) {
          fs.unlinkSync(filePath);
          deletedFiles++;
        }
      }
      
      console.log(`Deleted ${deletedFiles} old cache files`);
    }
    
    console.log("Cleanup completed successfully");
  } catch (error) {
    console.error("Cleanup failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

cleanup();