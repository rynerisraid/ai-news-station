import Navigation from "@/components/navigation"
import FeaturedStory from "@/components/featured-story"
import NewsGrid from "@/components/news-grid"
import TrendingTopics from "@/components/trending-topics"
import ExpertAnalysis from "@/components/expert-analysis"
import Footer from "@/components/footer"
import { serverSideTranslation } from "@/lib/i18n/index"

type Props = {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  const ns = ["homepage", "navigation", "common"] // namespace used for this page
  const { t } = await serverSideTranslation(locale, ns)
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Featured Story Section */}
      <section className="px-4 md:px-6 lg:px-8 pt-8 pb-12">
        <div className="max-w-7xl mx-auto">
          <FeaturedStory />
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="px-4 md:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NewsGrid />
          </div>
          <div className="space-y-8">
            <TrendingTopics />
            <ExpertAnalysis />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}