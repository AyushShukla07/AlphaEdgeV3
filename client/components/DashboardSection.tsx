import { TrendingUp, BarChart3, PieChart as PieChartIcon } from "lucide-react";

export function DashboardSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-foreground mb-6 animate-fade-in-up">
          Experience the Power of Prediction.
        </h2>

        <p className="text-center text-muted-foreground max-w-3xl mx-auto text-lg mb-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Compare your original portfolio against what AlphaEdge's insights
          could have achieved. See real performance — not just promises.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Mock Dashboard */}
          <div
            className="p-6 rounded-2xl bg-card border border-neon-green/30 shadow-2xl animate-fade-in-up neon-glow"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="space-y-6">
              {/* Charts */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full border-4 border-neon-green/30 border-t-neon-green flex items-center justify-center mb-2 animate-spin" style={{ animationDuration: "3s" }}>
                    <span className="text-lg font-bold text-neon-green">92%</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-semibold">Accuracy</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full border-4 border-neon-green/30 border-t-neon-green flex items-center justify-center mb-2 animate-spin" style={{ animationDuration: "4s" }}>
                    <span className="text-lg font-bold text-neon-green">+34%</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-semibold">Return Rate</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full border-4 border-neon-green/30 border-t-neon-green flex items-center justify-center mb-2 animate-spin" style={{ animationDuration: "5s" }}>
                    <span className="text-lg font-bold text-neon-green">12%</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-semibold">Risk Index</p>
                </div>
              </div>

              {/* Portfolio comparison */}
              <div className="border-t border-neon-green/20 pt-6">
                <h3 className="font-bold text-foreground mb-4">Portfolio Performance</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Your Original</span>
                      <span className="text-muted-foreground">+8.2%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-secondary/50 overflow-hidden">
                      <div className="h-full w-1/4 bg-muted-foreground/40" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">With AlphaEdge</span>
                      <span className="text-neon-green">+34.7%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-secondary/50 overflow-hidden">
                      <div className="h-full w-4/5 bg-neon-green" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <div className="flex gap-4">
              <TrendingUp className="w-8 h-8 text-neon-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-foreground text-lg mb-1">
                  Real Performance Metrics
                </h3>
                <p className="text-muted-foreground">
                  Track actual portfolio gains with detailed analytics and
                  performance breakdowns.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <BarChart3 className="w-8 h-8 text-neon-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-foreground text-lg mb-1">
                  Sector-by-Sector Insights
                </h3>
                <p className="text-muted-foreground">
                  See which sectors drive your gains and where AlphaEdge found
                  hidden opportunities.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <PieChartIcon className="w-8 h-8 text-neon-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-foreground text-lg mb-1">
                  Confidence Scoring
                </h3>
                <p className="text-muted-foreground">
                  Understand the probability of each prediction and adjust your
                  strategy accordingly.
                </p>
              </div>
            </div>

            <button className="mt-8 px-8 py-4 rounded-full bg-gradient-to-r from-neon-green to-neon-green/80 text-background font-semibold hover:shadow-lg transition-all duration-300 glow-button">
              View Full Dashboard
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
