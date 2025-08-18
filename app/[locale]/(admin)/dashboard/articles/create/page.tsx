import { CategoryService } from "@/lib/services/category.service";
import { CreateArticleForm } from "@/components/dashboard/create-article-form";

export default async function CreateArticlePage() {
  const categories = await CategoryService.getAllCategories();
  
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Create Article</h1>
      </div>
      <div className="grid gap-4 md:gap-6">
        <CreateArticleForm categories={categories} />
      </div>
    </div>
  );
}