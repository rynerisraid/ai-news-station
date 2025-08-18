import { ArticleService } from "@/lib/services/article.service";
import { ArticleTable } from "@/components/dashboard/article-table";

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = searchParams.page ? Number(searchParams.page) : 1;
  const status = searchParams.status ? String(searchParams.status) : undefined;
  const category_id = searchParams.category_id
    ? Number(searchParams.category_id)
    : undefined;

  const { articles, pagination } = await ArticleService.getArticles({
    page,
    limit: 10,
    status,
    category_id,
  });

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Articles</h1>
        <a
          href="/admin/articles/create"
          className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Create Article
        </a>
      </div>
      <div className="grid gap-4 md:gap-6">
        {/* 筛选器和文章表格 */}
        <ArticleTable articles={articles} pagination={pagination} />
      </div>
    </div>
  );
}
