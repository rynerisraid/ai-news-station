import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import NewsCard from "@/components/news-card";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

const categoryData = {
  technology: {
    name: "Technology",
    description:
      "Latest breakthroughs in AI technology, software development, and digital innovation.",
    articles: [
      {
        id: 5,
        category: "TECHNOLOGY",
        title:
          "Apple Unveils Revolutionary Neural Processing Unit for iPhone 16",
        excerpt:
          "The new A18 chip features dedicated AI acceleration hardware that enables real-time language translation and advanced computational photography.",
        author: "Tim Johnson",
        readTime: "4 min read",
        timestamp: "3 hours ago",
        image: "/placeholder.svg?height=200&width=300",
      },
      {
        id: 6,
        category: "TECHNOLOGY",
        title:
          "Google DeepMind Achieves Breakthrough in Protein Folding Prediction",
        excerpt:
          "AlphaFold 3 demonstrates unprecedented accuracy in predicting complex protein structures, opening new possibilities for drug discovery.",
        author: "Dr. Lisa Park",
        readTime: "6 min read",
        timestamp: "5 hours ago",
        image: "/placeholder.svg?height=200&width=300",
      },
    ],
  },
};

// Mock data - in a real app this would come from an API
const mockArticles = [
  {
    id: 1,
    title: "Latest Advances in AI Technology",
    excerpt:
      "Exploring the newest breakthroughs in artificial intelligence and their real-world applications.",
    image: "/placeholder.svg",
    category: "Technology",
    readTime: 5,
    date: "2023-06-15",
  },
  {
    id: 2,
    title: "Ethical Considerations in Machine Learning",
    excerpt: "How researchers are addressing bias and fairness in AI systems.",
    image: "/placeholder.svg",
    category: "Ethics",
    readTime: 3,
    date: "2023-06-12",
  },
];

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category =
    (await categoryData[params.slug as keyof typeof categoryData]) ||
    categoryData.technology;

  const filters = ["Latest", "Popular", "Research", "Business", "All Types"];

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      <section className="px-4 md:px-6 lg:px-8 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-6 md:mb-0">
              <h1 className="text-4xl font-bold mb-4">{category.name}</h1>
              <p className="text-gray-600 text-lg max-w-2xl">
                {category.description}
              </p>
            </div>
            <Button className="bg-black hover:bg-gray-800 flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span>Subscribe</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Options */}
      <section className="px-4 md:px-6 lg:px-8 py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter, index) => (
              <Button
                key={filter}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className={index === 0 ? "bg-black hover:bg-gray-800" : ""}>
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="px-4 md:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.articles.map((article) => (
              <NewsCard key={article.id} {...article} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
