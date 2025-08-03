"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye } from "lucide-react"

interface Article {
  id: number
  title: string
  status: string
  category_name: string
  author_name: string
  views_count: number
  created_at: string
}

interface ArticlesProps {
  articles: Article[]
  onDeleteArticle: (id: number) => void
}

export function Articles({ articles, onDeleteArticle }: ArticlesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Articles</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {articles.map((article) => (
            <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold">{article.title}</h3>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <span>{article.category_name}</span>
                  <span>by {article.author_name}</span>
                  <Badge variant={article.status === "published" ? "default" : "secondary"}>
                    {article.status}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{article.views_count}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => onDeleteArticle(article.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}