import { ArrowRight, RefreshCw } from "lucide-react";
import { useState } from "react";

const sectors = ["All Sectors", "Technology", "Banking", "Energy", "Healthcare", "Auto", "Pharma", "FMCG", "Metals"];

const newsItems = [
  {
    sector: "Technology",
    sentiment: "positive",
    sentimentPercent: 82,
    headline: "Apple suppliers report strong Q4 demand signals",
    summary: "Apple supplier reports show strong demand signals for Q4, indicating robust iPhone sales and continued strength in the tech sector.",
    impact: "+1.8%",
    source: "Economic Times",
    time: "18 minutes ago",
    confidence: 78,
  },
  {
    sector: "Banking",
    sentiment: "positive",
    sentimentPercent: 91,
    headline: "PSU banks show record profit growth in Q3",
    summary: "Public sector banks report record profit growth in Q3, driven by improved margins and lower provisioning requirements.",
    impact: "+3.5%",
    source: "Moneycontrol",
    time: "35 minutes ago",
    confidence: 85,
  },
  {
    sector: "Energy",
    sentiment: "negative",
    sentimentPercent: 35,
    headline: "Crude oil prices surge on OPEC+ production cuts",
    summary: "International crude oil prices rise sharply following OPEC+ announcement of extended production cuts through Q2 2026.",
    impact: "-2.3%",
    source: "Bloomberg",
    time: "1 hour ago",
    confidence: 72,
  },
];

export function NewsFeed() {
  const [activeFilter, setActiveFilter] = useState("All Sectors");

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 border-t border-accent-green/10">
      {/* Header */}
      <h2 className="text-3xl font-bold text-foreground mb-2">Live Market Intelligence</h2>
      <p className="text-muted-foreground mb-8">Real-time news analysis across all sectors</p>

      {/* Filter Pills */}
      <div className="flex gap-3 overflow-x-auto pb-8 mb-8 scrollbar-hide">
        {sectors.map((sector) => (
          <button
            key={sector}
            onClick={() => setActiveFilter(sector)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 font-medium text-sm ${
              activeFilter === sector
                ? "bg-gradient-to-r from-accent-green to-[#4ade80] text-background"
                : "bg-[#1a1f2e] border border-accent-green/20 text-muted-foreground hover:border-accent-green/50"
            }`}
          >
            {sector}
          </button>
        ))}
      </div>

      {/* News Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {newsItems.map((news, idx) => (
          <div
            key={idx}
            className="p-6 bg-[#1a1f2e]/60 border border-accent-green/15 rounded-2xl hover:shadow-lg hover:shadow-accent-green/10 hover:-translate-y-1 transition-all duration-300 group"
          >
            {/* Top Section */}
            <div className="flex items-start justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold">
                {news.sector}
              </span>
              <div className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <span className={`text-lg ${news.sentiment === "positive" ? "text-accent-green" : "text-red-500"}`}>
                    {news.sentiment === "positive" ? "🟢" : "🔴"}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {news.sentimentPercent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Headline */}
            <h3 className="text-base font-bold text-foreground mb-3 line-clamp-2">
              {news.headline}
            </h3>

            {/* Summary */}
            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
              {news.summary}
            </p>

            {/* Impact Badge */}
            <div className={`px-3 py-1.5 rounded-lg inline-block mb-4 text-sm font-semibold ${
              news.impact.includes("-") ? "bg-red-500/20 text-red-400" : "bg-accent-green/20 text-accent-green"
            }`}>
              📈 Your Portfolio: {news.impact}
            </div>

            {/* Metadata */}
            <div className="border-t border-accent-green/10 pt-4 mb-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <span className="font-medium">{news.source}</span>
                <span>{news.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs">AI Confidence: {news.confidence}%</span>
                <div className="h-1.5 flex-1 bg-[#1a1f2e] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent-green"
                    style={{ width: `${news.confidence}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg border border-accent-green/30 text-accent-green hover:border-accent-green/60 hover:bg-accent-green/10 transition-all">
                Read Full
              </button>
              <button className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg border border-accent-green/30 text-accent-green hover:border-accent-green/60 hover:bg-accent-green/10 transition-all flex items-center justify-center gap-1">
                Analyze <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center">
        <button className="px-6 py-3 border border-accent-green/30 text-accent-green font-semibold rounded-xl hover:border-accent-green/60 hover:bg-accent-green/10 transition-all flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Load More News
        </button>
      </div>
    </div>
  );
}
