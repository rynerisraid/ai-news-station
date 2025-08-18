"use client";

import { ArticleTable } from "./data-table";
import { columns } from "./articles";

// 定义基础类型而不是使用Prisma类型
interface User {
  id: number;
  name: string;
  email: string;
  avatar_url: string | null;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image_url: string | null;
  status: string;
  is_featured: boolean;
  read_time: number;
  views_count: number;
  published_at: Date | null;
  created_at: Date;
  updated_at: Date;
  category_id: number | null;
  author_id: number | null;
}

type ArticleWithRelations = Article & {
  category: Category | null;
  author: User | null;
};

export function ArticleTable({ 
  articles,
  pagination
}: { 
  articles: ArticleWithRelations[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}) {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-6">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                Title
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                Category
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                Status
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                Author
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                Created
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {articles.map((article) => (
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted" key={article.id}>
                <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0 font-medium">
                  {article.title}
                </td>
                <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                  {article.category?.name || "Uncategorized"}
                </td>
                <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    article.status === "published" 
                      ? "bg-green-100 text-green-800" 
                      : article.status === "draft" 
                        ? "bg-yellow-100 text-yellow-800" 
                        : "bg-blue-100 text-blue-800"
                  }`}>
                    {article.status.charAt(0).toUpperCase() + article.status.slice(1)}
                  </span>
                </td>
                <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                  {article.author?.name || "Unknown"}
                </td>
                <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                  {article.created_at.toLocaleDateString()}
                </td>
                <td className="p-4 align-middle [&:has([role=checkbox])]:pr-0">
                  <div className="flex items-center space-x-2">
                    <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                      Edit
                    </button>
                    <button className="text-sm font-medium text-red-600 hover:text-red-800">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="flex items-center justify-between px-4 py-4">
          <div className="text-sm text-muted-foreground">
            Showing page {pagination.page} of {pagination.totalPages}
          </div>
          <div className="flex space-x-2">
            <button 
              className="rounded border px-3 py-1 text-sm disabled:opacity-50"
              disabled={pagination.page <= 1}
            >
              Previous
            </button>
            <button 
              className="rounded border px-3 py-1 text-sm disabled:opacity-50"
              disabled={pagination.page >= pagination.totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}