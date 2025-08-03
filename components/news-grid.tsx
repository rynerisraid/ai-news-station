import NewsCard from "./news-card"

const newsItems = [
  {
    id: 1,
    title: "Breakthrough in Quantum Machine Learning",
    excerpt: "Scientists achieve quantum supremacy in machine learning tasks, opening new possibilities for complex problem solving.",
    image: "/placeholder.svg",
    category: "Research",
    readTime: 5,
    date: "2023-06-15",
  },
  {
    id: 2,
    title: "AI Ethics Framework Adopted by Major Tech Companies",
    excerpt: "Industry leaders collaborate on ethical guidelines for artificial intelligence development and deployment.",
    image: "/placeholder.svg",
    category: "Ethics",
    readTime: 3,
    date: "2023-06-12",
  },
  {
    id: 3,
    title: "Neural Networks Achieve Human-Level Performance in Medical Diagnosis",
    excerpt: "Deep learning models demonstrate remarkable accuracy in diagnosing rare diseases from medical imaging.",
    image: "/placeholder.svg",
    category: "Healthcare",
    readTime: 4,
    date: "2023-06-10",
  },
  {
    id: 4,
    title: "Startup Raises $50M for Sustainable AI Hardware",
    excerpt: "Innovative chip design reduces energy consumption for AI workloads by 90%, attracting major investors.",
    image: "/placeholder.svg",
    category: "Startups",
    readTime: 2,
    date: "2023-06-08",
  },
]

export default function NewsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {newsItems.map((item) => (
        <NewsCard key={item.id} {...item} />
      ))}
    </div>
  )
}
