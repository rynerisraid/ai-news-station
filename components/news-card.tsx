"use client"

import Link from "next/link"
import Image from "next/image"
import { Clock, User, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NewsCardProps {
  id: number
  category: string
  title: string
  excerpt: string
  author: string
  readTime: string
  timestamp: string
  image: string
}

export default function NewsCard({ id, category, title, excerpt, author, readTime, timestamp, image }: NewsCardProps) {
  return (
    <article className="group bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <Link href={`/article/${id}`}>
        <div className="relative">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-48 object-cover rounded-lg"
            width={300}
            height={200}
          />
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-600 tracking-wide uppercase">{category}</span>
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              <span>{timestamp}</span>
            </div>
          </div>

          <h3 className="text-lg font-bold leading-tight mb-3 group-hover:text-gray-700 transition-colors">{title}</h3>

          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{excerpt}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <User className="w-3 h-3" />
                <span>{author}</span>
              </div>
              <span>•</span>
              <span>{readTime}</span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="p-1 hover:bg-gray-100"
              onClick={(e) => {
                e.preventDefault()
                // Handle bookmark
              }}
            >
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Link>
    </article>
  )
}
