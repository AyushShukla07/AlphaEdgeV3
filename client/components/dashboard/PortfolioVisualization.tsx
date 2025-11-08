import { TrendingUp, AlertCircle, CheckCircle, BarChart3, Plus } from "lucide-react";

export function PortfolioVisualization() {
  const holdings = [
    {
      name: "Reliance Industries",
      sector: "Energy",
      sectorColor: "bg-orange-500/20 text-orange-400",
      quantity: 50,
      avgPrice: 2450,
      currentPrice: 2680,
      totalValue: 134000,
      gainLoss: 9.4,
      signal: "buy",
    },
    {
      name: "TCS",
      sector: "IT",
      sectorColor: "bg-blue-500/20 text-blue-400",
      quantity: 25,
      avgPrice: 3200,
      currentPrice: 3580,
      totalValue: 89500,
      gainLoss: 11.9,
      signal: "hold",
    },
    {
      name: "HDFC Bank",
      sector: "Banking",
      sectorColor: "bg-yellow-500/20 text-yellow-400",
      quantity: 100,
      avgPrice: 1650,
      currentPrice: 1580,
      totalValue: 158000,
      gainLoss: -4.2,
      signal: "sell",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 border-t border-accent-green/10">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-bold text-foreground">Your Portfolio</h2>
        <span className="inline-block px-3 py-1.5 rounded-full border border-accent-green/30 bg-accent-green/10 text-accent-green text-sm font-semibold">
          📊 Demo Mode
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-8">
          {/* Asset Allocation Card */}
          <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl">
            <h3 className="text-xl font-bold text-foreground mb-6">Asset Allocation</h3>
            
            {/* Pie Chart Placeholder */}
            <div className="flex items-center justify-center py-8">
              <div className="relative w-48 h-48">
                {/* Simple pie chart using CSS */}
                <div className="w-full h-full rounded-full" style={{
                  background: `conic-gradient(
                    #3b82f6 0deg 126deg,
                    #fbbf24 126deg 216deg,
                    #f97316 216deg 270deg,
                    #10b981 270deg 315deg,
                    #a855f7 315deg 360deg
                  )`
                }} />
                <div className="absolute inset-0 rounded-full bg-background/90 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Total Value</p>
                    <p className="text-2xl font-bold text-foreground">₹2,45,680</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-sm text-muted-foreground">Technology: 35%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-sm text-muted-foreground">Banking: 25%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-sm text-muted-foreground">Energy: 15%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sm text-muted-foreground">Healthcare: 12%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-sm text-muted-foreground">Consumer: 8%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-500" />
                <span className="text-sm text-muted-foreground">Others: 5%</span>
              </div>
            </div>
          </div>

          {/* Holdings Table */}
          <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl overflow-hidden">
            <h3 className="text-xl font-bold text-foreground mb-6">Your Holdings</h3>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-accent-green/10">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Stock</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Sector</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Qty</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Avg Price</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Current</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Value</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Gain/Loss</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-muted-foreground">Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding, idx) => (
                    <tr key={idx} className="border-b border-accent-green/5 hover:bg-accent-green/5 transition-colors">
                      <td className="py-4 px-4 text-sm font-medium text-foreground">{holding.name}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${holding.sectorColor}`}>
                          {holding.sector}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground text-right">{holding.quantity}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground text-right">₹{holding.avgPrice.toLocaleString()}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground text-right">₹{holding.currentPrice.toLocaleString()}</td>
                      <td className="py-4 px-4 text-sm font-semibold text-foreground text-right">₹{holding.totalValue.toLocaleString()}</td>
                      <td className={`py-4 px-4 text-sm font-semibold text-right ${holding.gainLoss > 0 ? "text-accent-green" : "text-red-500"}`}>
                        {holding.gainLoss > 0 ? "+" : ""}{holding.gainLoss.toFixed(1)}%
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                          holding.signal === "buy" ? "bg-accent-green/20 text-accent-green" :
                          holding.signal === "hold" ? "bg-yellow-500/20 text-yellow-400" :
                          "bg-red-500/20 text-red-400"
                        }`}>
                          {holding.signal === "buy" ? "🟢 Buy" : holding.signal === "hold" ? "🟡 Hold" : "🔴 Sell"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button className="mt-6 flex items-center gap-2 px-4 py-2 border border-dashed border-accent-green/30 rounded-lg text-accent-green hover:border-accent-green/60 hover:bg-accent-green/5 transition-all">
              <Plus className="w-4 h-4" />
              <span className="text-sm font-medium">Add More</span>
            </button>
          </div>
        </div>

        {/* Right Column - Performance & Insights */}
        <div className="space-y-8">
          {/* Performance Overview Card */}
          <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6">Performance</h3>

            <div className="space-y-4 mb-6">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Investment</p>
                <p className="text-lg font-semibold text-muted-foreground">₹2,15,000</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Current Value</p>
                <p className="text-3xl font-bold text-foreground">₹2,45,680</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Gains</p>
                <p className="text-2xl font-bold text-accent-green">+₹30,680 (+14.2%)</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Today's Change</p>
                <p className="text-lg font-semibold text-accent-green">+₹1,250 (+0.5%)</p>
              </div>
            </div>

            {/* Sparkline placeholder */}
            <div className="w-full h-12 bg-accent-green/5 rounded-lg flex items-center justify-center text-xs text-muted-foreground">
              30-day trend chart
            </div>

            {/* Time Period Selector */}
            <div className="flex gap-2 mt-6">
              {["7D", "1M", "3M", "1Y", "ALL"].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1 text-xs font-semibold rounded transition-all ${
                    period === "1M"
                      ? "bg-accent-green/20 text-accent-green"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* AI Insights Card */}
          <div className="p-8 bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl">
            <h3 className="text-lg font-bold text-foreground mb-6">AI Insights</h3>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Tech Exposure High</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Your tech sector exposure (35%) is above recommended 30%
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <div className="flex gap-3">
                  <BarChart3 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Banking Rally</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Banking sector showing +8% upside in next 30 days
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-accent-green/10 border border-accent-green/20">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Diversity Score: 7.8/10</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Well-balanced across 5 sectors
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 py-2 text-sm font-semibold text-accent-green hover:text-[#4ade80] transition-colors">
              View All Insights →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
