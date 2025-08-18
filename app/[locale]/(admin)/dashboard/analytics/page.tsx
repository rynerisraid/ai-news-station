import { db } from "@/lib/db";

export default async function AnalyticsPage() {
  // 获取文章统计信息
  const articleStats = await db.article.groupBy({
    by: ["status"],
    _count: {
      _all: true,
    },
  });

  // 获取分类统计信息
  const categoryStats = await db.category.findMany({
    where: { is_active: true },
    include: {
      _count: {
        select: { articles: true },
      },
    },
  });

  // 获取最近文章
  const recentArticles = await db.article.findMany({
    take: 5,
    orderBy: {
      created_at: "desc",
    },
    include: {
      category: true,
      author: {
        select: {
          name: true,
        },
      },
    },
  });

  // 计算总数
  const totalArticles = articleStats.reduce(
    (sum, stat) => sum + stat._count._all,
    0
  );
  const publishedArticles =
    articleStats.find((stat) => stat.status === "published")?._count._all || 0;
  const draftArticles =
    articleStats.find((stat) => stat.status === "draft")?._count._all || 0;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Analytics</h1>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium">Total Articles</h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-file-text h-4 w-4 text-muted-foreground">
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M10 9H8" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
          </div>
          <div className="text-2xl font-bold">{totalArticles}</div>
        </div>

        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium">Published</h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-check-circle h-4 w-4 text-muted-foreground">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <path d="m9 11 3 3L22 4" />
            </svg>
          </div>
          <div className="text-2xl font-bold">{publishedArticles}</div>
        </div>

        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium">Drafts</h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-file-question h-4 w-4 text-muted-foreground">
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M10 10.3c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2" />
              <path d="M12 17h.01" />
            </svg>
          </div>
          <div className="text-2xl font-bold">{draftArticles}</div>
        </div>

        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium">Categories</h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-layers h-4 w-4 text-muted-foreground">
              <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
              <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
              <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
            </svg>
          </div>
          <div className="text-2xl font-bold">{categoryStats.length}</div>
        </div>
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {/* 最近文章 */}
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="p-6">
            <h3 className="text-lg font-medium mb-4">Recent Articles</h3>
            <div className="space-y-4">
              {recentArticles.map((article) => (
                <div key={article.id} className="flex items-center">
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {article.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {article.category?.name} • by {article.author?.name}
                    </p>
                  </div>
                  <div className="ml-auto font-medium">
                    {new Date(article.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 分类分布 */}
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="p-6">
            <h3 className="text-lg font-medium mb-4">Articles by Category</h3>
            <div className="space-y-4">
              {categoryStats.map((category) => (
                <div key={category.id} className="flex items-center">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{category.name}</p>
                  </div>
                  <div className="flex items-center">
                    <div className="text-sm text-muted-foreground mr-2">
                      {category._count.articles} articles
                    </div>
                    <div className="w-24 bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{
                          width: `${
                            categoryStats.length > 0
                              ? (category._count.articles /
                                  Math.max(
                                    ...categoryStats.map(
                                      (c) => c._count.articles
                                    )
                                  )) *
                                100
                              : 0
                          }%`,
                        }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
