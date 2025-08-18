const { drizzle } = require('drizzle-orm/node-postgres');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

async function seed() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/ainews',
  });
  
  const db = drizzle(pool);

  try {
    console.log("Seeding database with initial data...");

    // Create default admin user (password: admin123)
    const adminPasswordHash = await bcrypt.hash('admin123', 10);
    const adminUserResult = await db.execute(`
      INSERT INTO users (email, password_hash, name, role, bio)
      VALUES ('admin@ainews.com', '${adminPasswordHash}', 'Admin User', 'admin', 'System Administrator')
      RETURNING *
    `);
    
    const adminUser = adminUserResult.rows[0];
    console.log("Created admin user:", adminUser.email);

    const editorPasswordHash = await bcrypt.hash('admin123', 10);
    const editorUserResult = await db.execute(`
      INSERT INTO users (email, password_hash, name, role, bio)
      VALUES ('editor@ainews.com', '${editorPasswordHash}', 'Editor User', 'editor', 'Content Editor')
      RETURNING *
    `);
    
    const editorUser = editorUserResult.rows[0];
    console.log("Created editor user:", editorUser.email);

    const authorPasswordHash = await bcrypt.hash('admin123', 10);
    const authorUserResult = await db.execute(`
      INSERT INTO users (email, password_hash, name, role, bio)
      VALUES ('author@ainews.com', '${authorPasswordHash}', 'Dr. Sarah Chen', 'author', 'AI Research Specialist')
      RETURNING *
    `);
    
    const authorUser = authorUserResult.rows[0];
    console.log("Created author user:", authorUser.email);

    // Create categories
    const categories = [
      { name: 'Technology', slug: 'technology', description: 'Latest breakthroughs in AI technology, software development, and digital innovation.' },
      { name: 'Research', slug: 'research', description: 'Academic research, scientific papers, and breakthrough discoveries in AI.' },
      { name: 'Business', slug: 'business', description: 'AI industry news, startup funding, and business applications.' },
      { name: 'Healthcare', slug: 'healthcare', description: 'AI applications in medicine, drug discovery, and healthcare innovation.' },
      { name: 'Ethics', slug: 'ethics', description: 'AI ethics, policy discussions, and societal implications.' },
      { name: 'Startups', slug: 'startups', description: 'AI startup news, funding rounds, and emerging companies.' }
    ];

    const createdCategories = [];
    for (const categoryData of categories) {
      const categoryResult = await db.execute(`
        INSERT INTO categories (name, slug, description)
        VALUES ('${categoryData.name}', '${categoryData.slug}', '${categoryData.description}')
        RETURNING *
      `);
      
      const category = categoryResult.rows[0];
      createdCategories.push(category);
      console.log("Created category:", category.name);
    }

    console.log("Seeding completed successfully");
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seed();