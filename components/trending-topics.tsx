import Link from "next/link"
import { TrendingUp } from "lucide-react"

const trendingTopics = [
  { name: "GPT-5 Release", count: "2.3k discussions" },
  { name: "Quantum AI", count: "1.8k discussions" },
  { name: "AI Regulation", count: "1.5k discussions" },
  { name: "Neural Networks", count: "1.2k discussions" },
  { name: "Machine Learning", count: "980 discussions" },
  { name: "Deep Learning", count: "756 discussions" },
]

export default function TrendingTopics() {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="w-5 h-5" />
        <h3 className="text-lg font-bold">Trending Topics</h3>
      </div>

      <div className="space-y-4">
        {trendingTopics.map((topic, index) => (
          <Link key={topic.name} href={`/search?q=${encodeURIComponent(topic.name)}`} className="block group">
            <div className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-400">{(index + 1).toString().padStart(2, "0")}</span>
                  <span className="font-medium group-hover:text-gray-700 transition-colors">{topic.name}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 ml-6">{topic.count}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
