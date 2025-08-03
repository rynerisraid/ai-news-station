import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { Clock, User, Share2, Bookmark, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ArticlePageProps {
  params: {
    id: string
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const relatedArticles = [
    {
      id: 7,
      title: "The Ethics of AI Decision Making in Healthcare",
      category: "Healthcare",
      readTime: "5 min read",
    },
    {
      id: 8,
      title: "How Machine Learning is Revolutionizing Drug Discovery",
      category: "Research",
      readTime: "7 min read",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Article Header */}
      <article className="px-4 md:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium uppercase tracking-wide">
                TECHNOLOGY
              </span>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>2 hours ago</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Revolutionary AI Model Achieves Human-Level Reasoning in Complex Problem Solving
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Researchers at Stanford unveil GPT-5, a groundbreaking artificial intelligence system that demonstrates
              unprecedented capabilities in logical reasoning, creative problem-solving, and multi-step analysis.
            </p>

            <div className="flex items-center justify-between border-b border-gray-200 pb-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="font-medium">Dr. Sarah Chen</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">8 min read</span>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative w-full h-64 md:h-96 mb-8">
            <img
              src="/placeholder.svg"
              alt="Article header image"
              className="w-full h-full object-cover rounded-lg"
              width={800}
              height={500}
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed mb-6">
              In a groundbreaking development that could reshape the landscape of artificial intelligence, researchers
              at Stanford University have announced the successful creation of GPT-5, an AI system that demonstrates
              reasoning capabilities previously thought to be exclusive to human cognition.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              The new model, which builds upon the transformer architecture that has powered recent AI breakthroughs,
              introduces novel mechanisms for multi-step reasoning and logical inference. Unlike its predecessors, GPT-5
              can maintain coherent chains of thought across complex problem-solving scenarios, demonstrating what
              researchers describe as "genuine understanding" rather than pattern matching.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Key Breakthrough Features</h2>

            <p className="text-lg leading-relaxed mb-6">
              The research team, led by Dr. Sarah Chen, identified several key innovations that enable GPT-5's advanced
              reasoning capabilities:
            </p>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li className="text-lg">
                Dynamic attention mechanisms that can focus on relevant information across extended contexts
              </li>
              <li className="text-lg">
                Hierarchical reasoning structures that mirror human problem-solving approaches
              </li>
              <li className="text-lg">Self-verification systems that check the consistency of generated solutions</li>
              <li className="text-lg">Adaptive learning protocols that improve performance through interaction</li>
            </ul>

            <p className="text-lg leading-relaxed mb-6">
              Perhaps most remarkably, GPT-5 demonstrated the ability to solve mathematical proofs, design complex
              algorithms, and even engage in creative problem-solving tasks that require genuine insight and innovation.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Implications for the Future</h2>

            <p className="text-lg leading-relaxed mb-6">
              The implications of this breakthrough extend far beyond academic research. Industries ranging from
              healthcare and finance to education and scientific research could see transformative changes as AI systems
              become capable of genuine reasoning and problem-solving.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              However, the researchers emphasize the importance of responsible development and deployment. "With great
              capability comes great responsibility," notes Dr. Chen. "We must ensure that these powerful systems are
              developed with appropriate safeguards and ethical considerations."
            </p>
          </div>

          {/* Reader Actions */}
          <div className="border-t border-gray-200 pt-8 mt-12">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <Bookmark className="w-4 h-4" />
                  <span>Save Article</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <MessageCircle className="w-4 h-4" />
                  <span>Comments (24)</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </Button>
              </div>
            </div>

            {/* Related Articles */}
            <div>
              <h3 className="text-xl font-bold mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`/article/${article.id}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="text-sm text-gray-500 mb-2">{article.category}</div>
                    <h4 className="font-semibold mb-2">{article.title}</h4>
                    <div className="text-sm text-gray-500">{article.readTime}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
