"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"

interface Category {
  id: number
  name: string
}

interface CreateArticleProps {
  newArticle: {
    title: string
    slug: string
    excerpt: string
    content: string
    category_id: string
    status: string
    is_featured: boolean
    read_time: number
  }
  categories: Category[]
  onArticleChange: (article: any) => void
  onCreateArticle: () => void
}

export function CreateArticle({ newArticle, categories, onArticleChange, onCreateArticle }: CreateArticleProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Article</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Title</label>
            <Input
              value={newArticle.title}
              onChange={(e) => onArticleChange({ ...newArticle, title: e.target.value })}
              placeholder="Article title"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Slug</label>
            <Input
              value={newArticle.slug}
              onChange={(e) => onArticleChange({ ...newArticle, slug: e.target.value })}
              placeholder="article-slug"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Excerpt</label>
          <Textarea
            value={newArticle.excerpt}
            onChange={(e) => onArticleChange({ ...newArticle, excerpt: e.target.value })}
            placeholder="Brief description of the article"
            rows={3}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Content</label>
          <Textarea
            value={newArticle.content}
            onChange={(e) => onArticleChange({ ...newArticle, content: e.target.value })}
            placeholder="Article content (Markdown supported)"
            rows={10}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium">Category</label>
            <Select
              value={newArticle.category_id}
              onValueChange={(value) => onArticleChange({ ...newArticle, category_id: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id.toString()}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium">Status</label>
            <Select
              value={newArticle.status}
              onValueChange={(value) => onArticleChange({ ...newArticle, status: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium">Read Time (minutes)</label>
            <Input
              type="number"
              value={newArticle.read_time}
              onChange={(e) =>
                onArticleChange({ ...newArticle, read_time: Number.parseInt(e.target.value) || 5 })
              }
              min="1"
            />
          </div>
        </div>

        <Button onClick={onCreateArticle} className="w-full">
          <Plus className="w-4 h-4 mr-2" />
          Create Article
        </Button>
      </CardContent>
    </Card>
  )
}