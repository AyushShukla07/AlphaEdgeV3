import { TrendingUp, TrendingDown } from "lucide-react";

const sectors = [
  { name: "Banking", performance: 3.2, exposure: 25, signal: "bullish" },
  { name: "IT", performance: 5.7, exposure: 35, signal: "bullish" },
  { name: "Energy", performance: -2.1, exposure: 15, signal: "bearish" },
  { name: "Healthcare", performance: 1.8, exposure: 12, signal: "neutral" },
  { name: "Auto", performance: 4.3, exposure: 8, signal: "bullish" },
  { name: "Pharma", performance: 2.5, exposure: 5, signal: "neutral" },
];

export function SectorAnalyzer() {
  const getPerformanceColor = (perf: number) => {
    if (perf > 5) return "bg-green-600 border-green-500";
    if (perf > 2) return "bg-green-500 border-green-400";
    if (perf > -2) return "bg-yellow-600 border-yellow-500";
    if (perf > -5) return "bg-red-500 border-red-400";
    return "bg-red-600 border-red-500";
  };

  const getSignalBadge = (signal: string) => {
    switch (signal) {
      case "bullish":
        return "🟢 Bullish";
      case "bearish":
        return "🔴 Bearish";
      default:
        return "🟡 Neutral";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 border-t border-accent-green/10">
      {/* Header */}
      <h2 className="text-3xl font-bold text-foreground mb-2">Sector Performance & Predictions</h2>
      <p className="text-muted-foreground mb-8">AI-analyzed impact on your portfolio</p>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
        {sectors.map((sector, idx) => (
          <div
            key={idx}
            className={`p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200 group hover:scale-105 ${getPerformanceColor(sector.performance)}`}
          >
            {/* Sector Name */}
            <p className="text-white font-bold text-lg mb-3">{sector.name}</p>

            {/* Performance */}
            <div className="flex items-end gap-1 mb-3">
              <span className="text-3xl font-bold text-white">
                {sector.performance > 0 ? "+" : ""}{sector.performance.toFixed(1)}%
              </span>
              {sector.performance > 0 ? (
                <TrendingUp className="w-6 h-6 mb-1" />
              ) : (
                <TrendingDown className="w-6 h-6 mb-1" />
              )}
            </div>

            {/* Exposure */}
            <div className="mb-3">
              <p className="text-xs text-white/70 mb-1">Your exposure: {sector.exposure}%</p>
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white"
                  style={{ width: `${sector.exposure}%` }}
                />
              </div>
            </div>

            {/* Signal Badge */}
            <span className="text-xs font-bold text-white bg-black/20 px-2 py-1 rounded inline-block">
              {getSignalBadge(sector.signal)}
            </span>
          </div>
        ))}
      </div>

      {/* Key Insights Section */}
      <div className="bg-gradient-to-r from-background to-[#1a1f2e] border border-accent-green/20 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-foreground mb-8">What This Means For You</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Best Performing */}
          <div className="p-6 rounded-xl bg-[#1a1f2e]/50 border border-accent-green/15">
            <p className="text-lg font-bold text-accent-green mb-2">🏆 Best Performing</p>
            <p className="font-bold text-foreground mb-2">IT Sector +5.7%</p>
            <p className="text-sm text-muted-foreground">
              Your IT holdings gained ₹8,450 today
            </p>
          </div>

          {/* Attention Needed */}
          <div className="p-6 rounded-xl bg-[#1a1f2e]/50 border border-orange-500/15">
            <p className="text-lg font-bold text-orange-400 mb-2">⚠️ Attention Needed</p>
            <p className="font-bold text-foreground mb-2">Energy Sector -2.1%</p>
            <p className="text-sm text-muted-foreground">
              Consider reducing exposure from 15% to 10%
            </p>
          </div>

          {/* Opportunity */}
          <div className="p-6 rounded-xl bg-[#1a1f2e]/50 border border-accent-green/15">
            <p className="text-lg font-bold text-accent-green mb-2">💎 Opportunity</p>
            <p className="font-bold text-foreground mb-2">Banking Sector Rally</p>
            <p className="text-sm text-muted-foreground">
              AI forecasts +8% growth in next 30 days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
