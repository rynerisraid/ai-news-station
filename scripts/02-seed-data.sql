-- Seed initial data for AI News Station

-- Insert default admin user (password: admin123)
INSERT INTO users (email, password_hash, name, role, bio) VALUES 
('admin@ainews.com', '$2b$10$rQZ8kHWKtGKVQZ8kHWKtGOuKVQZ8kHWKtGKVQZ8kHWKtGKVQZ8kHW', 'Admin User', 'admin', 'System Administrator'),
('editor@ainews.com', '$2b$10$rQZ8kHWKtGKVQZ8kHWKtGOuKVQZ8kHWKtGKVQZ8kHWKtGKVQZ8kHW', 'Editor User', 'editor', 'Content Editor'),
('author@ainews.com', '$2b$10$rQZ8kHWKtGKVQZ8kHWKtGOuKVQZ8kHWKtGKVQZ8kHWKtGKVQZ8kHW', 'Dr. Sarah Chen', 'author', 'AI Research Specialist');

-- Insert categories
INSERT INTO categories (name, slug, description) VALUES 
('Technology', 'technology', 'Latest breakthroughs in AI technology, software development, and digital innovation.'),
('Research', 'research', 'Academic research, scientific papers, and breakthrough discoveries in AI.'),
('Business', 'business', 'AI industry news, startup funding, and business applications.'),
('Healthcare', 'healthcare', 'AI applications in medicine, drug discovery, and healthcare innovation.'),
('Ethics', 'ethics', 'AI ethics, policy discussions, and societal implications.'),
('Startups', 'startups', 'AI startup news, funding rounds, and emerging companies.');

-- Insert sample tags
INSERT INTO tags (name, slug) VALUES 
('Machine Learning', 'machine-learning'),
('Deep Learning', 'deep-learning'),
('Neural Networks', 'neural-networks'),
('GPT', 'gpt'),
('OpenAI', 'openai'),
('Google', 'google'),
('Meta', 'meta'),
('Healthcare AI', 'healthcare-ai'),
('Computer Vision', 'computer-vision'),
('Natural Language Processing', 'nlp');

-- Insert sample articles
INSERT INTO articles (title, slug, excerpt, content, category_id, author_id, status, is_featured, read_time, published_at) VALUES 
(
    'Revolutionary AI Model Achieves Human-Level Reasoning in Complex Problem Solving',
    'revolutionary-ai-model-human-level-reasoning',
    'Researchers at Stanford unveil GPT-5, a groundbreaking artificial intelligence system that demonstrates unprecedented capabilities in logical reasoning, creative problem-solving, and multi-step analysis.',
    'In a groundbreaking development that could reshape the landscape of artificial intelligence, researchers at Stanford University have announced the successful creation of GPT-5, an AI system that demonstrates reasoning capabilities previously thought to be exclusive to human cognition.

The new model, which builds upon the transformer architecture that has powered recent AI breakthroughs, introduces novel mechanisms for multi-step reasoning and logical inference. Unlike its predecessors, GPT-5 can maintain coherent chains of thought across complex problem-solving scenarios, demonstrating what researchers describe as "genuine understanding" rather than pattern matching.

## Key Breakthrough Features

The research team, led by Dr. Sarah Chen, identified several key innovations that enable GPT-5''s advanced reasoning capabilities:

- Dynamic attention mechanisms that can focus on relevant information across extended contexts
- Hierarchical reasoning structures that mirror human problem-solving approaches  
- Self-verification systems that check the consistency of generated solutions
- Adaptive learning protocols that improve performance through interaction

Perhaps most remarkably, GPT-5 demonstrated the ability to solve mathematical proofs, design complex algorithms, and even engage in creative problem-solving tasks that require genuine insight and innovation.

## Implications for the Future

The implications of this breakthrough extend far beyond academic research. Industries ranging from healthcare and finance to education and scientific research could see transformative changes as AI systems become capable of genuine reasoning and problem-solving.

However, the researchers emphasize the importance of responsible development and deployment. "With great capability comes great responsibility," notes Dr. Chen. "We must ensure that these powerful systems are developed with appropriate safeguards and ethical considerations."',
    1, 3, 'published', true, 8, CURRENT_TIMESTAMP - INTERVAL '2 hours'
),
(
    'Meta Announces Breakthrough in Quantum-AI Hybrid Computing',
    'meta-quantum-ai-hybrid-computing',
    'The social media giant reveals a new approach combining quantum computing with machine learning that could revolutionize data processing speeds.',
    'Meta has unveiled a revolutionary approach to artificial intelligence that combines quantum computing principles with traditional machine learning algorithms, potentially offering exponential improvements in processing speed and computational efficiency.

The breakthrough, announced at the company''s annual AI research conference, represents a significant leap forward in the quest to overcome the computational limitations that have constrained AI development. By leveraging quantum superposition and entanglement, Meta''s new hybrid system can process multiple solution paths simultaneously, dramatically reducing the time required for complex AI training and inference tasks.

## Technical Innovation

The quantum-AI hybrid system utilizes a novel architecture that seamlessly integrates quantum processing units (QPUs) with classical neural networks. This approach allows the system to:

- Process exponentially larger datasets in parallel
- Optimize neural network parameters using quantum algorithms
- Achieve faster convergence in training deep learning models
- Reduce energy consumption by up to 90% compared to traditional systems

Early testing has shown remarkable results, with the hybrid system completing certain AI training tasks in minutes that would typically require days on conventional hardware.

## Industry Impact

The implications of this breakthrough extend across multiple industries. Financial institutions could use the technology for real-time fraud detection and risk assessment, while pharmaceutical companies could accelerate drug discovery processes. The technology also holds promise for advancing autonomous vehicle development and improving natural language processing capabilities.',
    2, 3, 'published', false, 5, CURRENT_TIMESTAMP - INTERVAL '4 hours'
);

-- Link articles with tags
INSERT INTO article_tags (article_id, tag_id) VALUES 
(1, 1), (1, 2), (1, 4),
(2, 1), (2, 6), (2, 9);

-- Insert newsletter subscriptions
INSERT INTO newsletter_subscriptions (email) VALUES 
('subscriber1@example.com'),
('subscriber2@example.com'),
('subscriber3@example.com');
