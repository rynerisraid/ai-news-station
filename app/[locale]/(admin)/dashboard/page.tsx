import { ChartAreaInteractive } from "@/components/dashboard/chart-area-interactive";
import { DataTable } from "@/components/dashboard/data-table";
import { ArticleService } from "@/lib/services/article.service";

export default async function Page() {
  // 使用ArticleService获取文章数据
  const { articles } = await ArticleService.getArticles({
    page: 1,
    limit: 50,
  });

  // 转换数据格式以匹配表格组件的期望格式
  const data: {
    id: number;
    header: string;
    type: string;
    status: string;
    target: string;
    limit: string;
    reviewer: string;
  }[] = articles.map((article) => ({
    id: article.id,
    header: article.title,
    type: article.category?.name || "未分类",
    status: article.status || "draft",
    target: article.is_featured ? "推荐" : "普通",
    limit: `${article.read_time || 0} 分钟`,
    reviewer: article.author?.name || "未知作者",
  }));

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-3 md:py-3">
        <div className="px-4 lg:px-6">
          <ChartAreaInteractive />
        </div>
        <DataTable data={data} />
      </div>
    </div>
  );
}