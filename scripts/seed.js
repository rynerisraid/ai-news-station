const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function seed() {
  try {
    console.log("Seeding database with initial data...");

    // Create default admin user (password: admin123)
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@ainews.com',
        password_hash: await bcrypt.hash('admin123', 10),
        name: 'Admin User',
        role: 'admin',
        bio: 'System Administrator'
      }
    });
    console.log("Created admin user:", adminUser.email);

    const editorUser = await prisma.user.create({
      data: {
        email: 'editor@ainews.com',
        password_hash: await bcrypt.hash('admin123', 10),
        name: 'Editor User',
        role: 'editor',
        bio: 'Content Editor'
      }
    });
    console.log("Created editor user:", editorUser.email);

    const authorUser = await prisma.user.create({
      data: {
        email: 'author@ainews.com',
        password_hash: await bcrypt.hash('admin123', 10),
        name: 'Dr. Sarah Chen',
        role: 'author',
        bio: 'AI Research Specialist'
      }
    });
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
      const category = await prisma.category.create({
        data: categoryData
      });
      createdCategories.push(category);
      console.log("Created category:", category.name);
    }

    // Create sample tags
    const tags = [
      { name: 'Machine Learning', slug: 'machine-learning' },
      { name: 'Deep Learning', slug: 'deep-learning' },
      { name: 'Neural Networks', slug: 'neural-networks' },
      { name: 'GPT', slug: 'gpt' },
      { name: 'OpenAI', slug: 'openai' },
      { name: 'Google', slug: 'google' },
      { name: 'Meta', slug: 'meta' },
      { name: 'Healthcare AI', slug: 'healthcare-ai' },
      { name: 'Computer Vision', slug: 'computer-vision' },
      { name: 'Natural Language Processing', slug: 'nlp' }
    ];

    const createdTags = [];
    for (const tagData of tags) {
      const tag = await prisma.tag.create({
        data: tagData
      });
      createdTags.push(tag);
      console.log("Created tag:", tag.name);
    }

    // Create sample article
    const article = await prisma.article.create({
      data: {
        title: 'Revolutionary AI Model Achieves Human-Level Reasoning in Complex Problem Solving',
        slug: 'revolutionary-ai-model-human-level-reasoning',
        excerpt: 'Researchers at Stanford unveil GPT-5, a groundbreaking artificial intelligence system that demonstrates unprecedented capabilities in logical reasoning, creative problem-solving, and multi-step analysis.',
        content: 'In a groundbreaking development that could reshape the landscape of artificial intelligence, researchers at Stanford University have announced the successful creation of GPT-5, an AI system that demonstrates reasoning capabilities previously thought to be exclusive to human cognition.\n\nThe new model, which builds upon the transformer architecture that has powered recent AI breakthroughs, introduces novel mechanisms for multi-step reasoning and logical inference. Unlike its predecessors, GPT-5 can maintain coherent chains of thought across complex problem-solving scenarios, demonstrating what researchers describe as "genuine understanding" rather than pattern matching.\n\n## Key Breakthrough Features\n\nThe research team, led by Dr. Sarah Chen, identified several key innovations that enable GPT-5\'s advanced reasoning capabilities:\n\n- Dynamic attention mechanisms that can focus on relevant information across extended contexts\n- Hierarchical reasoning structures that mirror human problem-solving approaches  \n- Self-verification systems that check the consistency of generated solutions\n- Adaptive learning protocols that improve performance through interaction\n\nPerhaps most remarkably, GPT-5 demonstrated the ability to solve mathematical proofs, design complex algorithms, and even engage in creative problem-solving tasks that require genuine insight and innovation.',
        category_id: createdCategories[0].id, // Technology category
        author_id: authorUser.id,
        status: 'published',
        is_featured: true,
        read_time: 8,
        published_at: new Date()
      }
    });
    console.log("Created article:", article.title);

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();