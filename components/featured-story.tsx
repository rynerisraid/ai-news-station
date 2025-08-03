import Link from "next/link"
import Image from "next/image"
import { Clock, User } from "lucide-react"

export default function FeaturedStory() {
  return (
    <Link href="/article/breakthrough-ai-model" className="group block">
      <article className="relative overflow-hidden rounded-lg bg-gray-50 transition-all duration-300 group-hover:shadow-lg">
        <div className="aspect-[16/9] md:aspect-[21/9] relative">
          <img
            src="/placeholder.svg"
            alt="Featured story image"
            className="w-full h-64 md:h-96 object-cover rounded-lg"
            width={800}
            height={400}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
            <div className="max-w-4xl">
              <div className="flex items-center space-x-4 mb-4">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                  TECHNOLOGY
                </span>
                <div className="flex items-center space-x-2 text-sm opacity-90">
                  <Clock className="w-4 h-4" />
                  <span>2 hours ago</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
                Revolutionary AI Model Achieves Human-Level Reasoning in Complex Problem Solving
              </h1>

              <p className="text-lg md:text-xl opacity-90 mb-6 max-w-3xl">
                Researchers at Stanford unveil GPT-5, a groundbreaking artificial intelligence system that demonstrates
                unprecedented capabilities in logical reasoning, creative problem-solving, and multi-step analysis.
              </p>

              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Dr. Sarah Chen</span>
                </div>
                <span>•</span>
                <span>8 min read</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
