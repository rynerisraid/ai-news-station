import Link from "next/link"
import { Clock } from "lucide-react"

const expertAnalyses = [
    {
      id: 1,
      title: "Transformer Architecture Breakthrough",
      name: "Alex Johnson",
      role: "AI Research Lead",
      avatar: "/placeholder-user.jpg",
      analysis: "Recent breakthroughs in transformer architectures are revolutionizing natural language processing. The new attention mechanisms show 30% improvement in context retention.",
      author: "Alex Johnson",
      timestamp: "2023-06-15",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Edge Computing for AI Models",
      name: "Sam Chen",
      role: "Machine Learning Engineer",
      avatar: "/placeholder-user.jpg",
      analysis: "Edge computing deployment of AI models has reached a tipping point. We're seeing 50% reduction in latency for real-time inference applications.",
      author: "Sam Chen",
      timestamp: "2023-06-12",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "AI Ethics and Regulation",
      name: "Taylor Williams",
      role: "Ethics in AI Specialist",
      avatar: "/placeholder-user.jpg",
      analysis: "As AI becomes more pervasive, regulatory frameworks are struggling to keep pace. New guidelines on algorithmic transparency are expected next quarter.",
      author: "Taylor Williams",
      timestamp: "2023-06-10",
      readTime: "4 min read"
    },
]

export default function ExpertAnalysis() {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h3 className="text-lg font-bold mb-6">Expert Analysis</h3>

      <div className="space-y-6">
        {expertAnalyses.map((analysis) => (
          <Link key={analysis.id} href={`/analysis/${analysis.id}`} className="block group">
            <article className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
              <h4 className="font-semibold leading-tight mb-3 group-hover:text-gray-700 transition-colors">
                {analysis.title}
              </h4>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {analysis.analysis}
              </p>

              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <img
                    className="h-10 w-10 rounded-full object-cover"
                    src={analysis.avatar || "/placeholder-user.jpg"}
                    alt={analysis.name}
                    width={40}
                    height={40}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="font-medium text-gray-900">{analysis.author}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-500">{analysis.role}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                    <Clock className="w-3 h-3" />
                    <span>{analysis.timestamp}</span>
                    <span>•</span>
                    <span>{analysis.readTime}</span>
                  </div>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  )
}