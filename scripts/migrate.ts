import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { sql } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';

async function migrate() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/ainews',
  });
  
  const db = drizzle(pool);

  try {
    console.log("Starting database migrations...");

    // Read and execute the initial schema
    const initialSchema = fs.readFileSync(path.join(__dirname, "01-create-database.sql"), "utf8");
    
    // Split the schema into individual statements
    const statements = initialSchema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0);

    // Execute each statement
    for (const statement of statements) {
      if (statement.toUpperCase().startsWith('CREATE TABLE') || 
          statement.toUpperCase().startsWith('CREATE INDEX') ||
          statement.toUpperCase().startsWith('CREATE OR REPLACE FUNCTION') ||
          statement.toUpperCase().startsWith('CREATE TRIGGER')) {
        try {
          await db.execute(sql.raw(statement));
          console.log(`Executed: ${statement.substring(0, 50)}...`);
        } catch (error: any) {
          // Ignore errors for already existing tables/indexes
          if (!error.message.includes('already exists')) {
            throw error;
          }
        }
      }
    }

    console.log("Database migration completed successfully");
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

migrate();