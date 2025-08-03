"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Search, Filter, Clock, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("Machine Learning")

  const searchResults = [
    {
      id: 1,
      title: "Machine Learning in Healthcare: New Breakthrough",
      category: "Healthcare",
      timestamp: "2 hours ago",
      readTime: "5 min read",
      excerpt:
        "Researchers at MIT have developed a new ML model that can predict patient outcomes with 95% accuracy, revolutionizing personalized medicine approaches.",
      author: "Dr. Emily Watson",
    },
    {
      id: 2,
      title: "Top 10 ML Frameworks for 2024",
      category: "Technology",
      timestamp: "1 day ago",
      readTime: "8 min read",
      excerpt:
        "As we enter 2024, the landscape of machine learning frameworks continues to evolve. Here are the most important tools every ML engineer should know.",
      author: "Alex Chen",
    },
    {
      id: 3,
      title: "The Ethics of Machine Learning in Hiring",
      category: "Ethics",
      timestamp: "2 days ago",
      readTime: "6 min read",
      excerpt:
        "Companies increasingly use ML algorithms for recruitment, but concerns about bias and fairness are growing among HR professionals and candidates.",
      author: "Sarah Martinez",
    },
  ]

  const filters = [
    { name: "Date", options: ["Any time", "Past hour", "Past 24 hours", "Past week", "Past month"] },
    { name: "Category", options: ["All", "Technology", "Research", "Business", "Healthcare", "Ethics"] },
    { name: "Content Type", options: ["All", "Articles", "Analysis", "News", "Research Papers"] },
    { name: "Source", options: ["All sources", "Internal", "External", "Research institutions"] },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Search Header */}
      <section className="px-4 md:px-6 lg:px-8 py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-4">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-lg border-gray-300 focus:border-black"
                placeholder="Search AI topics, companies, people..."
              />
            </div>
            <Button className="bg-black hover:bg-gray-800 h-12 px-6">Search</Button>
          </div>
          <p className="text-gray-600">
            <span className="font-medium">1,234 results</span> found for "{searchQuery}"
          </p>
        </div>
      </section>

      {/* Search Filters */}
      <section className="px-4 md:px-6 lg:px-8 py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4">
            {filters.map((filter) => (
              <div key={filter.name} className="relative">
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <span>{filter.name}</span>
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Results */}
      <section className="px-4 md:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-8">
            {searchResults.map((result) => (
              <Link key={result.id} href={`/article/${result.id}`} className="block group">
                <article className="border-b border-gray-200 pb-8 last:border-b-0">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">{result.category}</span>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{result.timestamp}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>•</span>
                      <span>{result.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-3 group-hover:text-gray-700 transition-colors">
                    {result.title}
                  </h2>

                  <p className="text-gray-600 leading-relaxed mb-4">{result.excerpt}</p>

                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <User className="w-4 h-4" />
                    <span>{result.author}</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
