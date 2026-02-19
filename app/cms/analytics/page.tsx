import type { Metadata } from "next"
import { getDashboardStats, getViewsOverTime, getTopPosts, getSubscriberGrowth } from "@/lib/actions/analytics"
import { getReferrerStats } from "@/lib/actions/analytics"
import { AnalyticsDashboard } from "@/components/cms/analytics-dashboard"

export const metadata: Metadata = {
  title: "Analytics",
}

export default async function AnalyticsPage() {
  const [stats, viewsData, topPosts, subscriberGrowth, referrerStats] = await Promise.all([
    getDashboardStats(),
    getViewsOverTime(30),
    getTopPosts(10),
    getSubscriberGrowth(30),
    getReferrerStats(),
  ])

  return (
    <AnalyticsDashboard
      stats={stats}
      viewsData={viewsData}
      topPosts={topPosts}
      subscriberGrowth={subscriberGrowth}
      referrerStats={referrerStats}
    />
  )
}
