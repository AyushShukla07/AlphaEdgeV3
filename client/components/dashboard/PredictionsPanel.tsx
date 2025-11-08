import { Clock, Calendar, TrendingUp, Radio } from "lucide-react";

export function PredictionsPanel() {
  const predictions = [
    {
      title: "24 Hour Forecast",
      icon: Clock,
      borderColor: "border-yellow-600 shadow-yellow-500/20",
      bgColor: "bg-yellow-500/5",
      prediction: "Banking Sector: +3.5% to +4.2%",
      confidence: 87,
      reasoning: [
        "RBI policy announcement tomorrow (positive sentiment)",
        "15 major banks reported earnings beat",
        "FII inflow increased by ₹2,400 Cr in banking",
      ],
      impact: "₹6,200 - ₹8,900",
      impactColor: "text-accent-green",
      action: "View Full Analysis",
    },
    {
      title: "7-Day Forecast",
      icon: Calendar,
      borderColor: "border-blue-600 shadow-blue-500/20",
      bgColor: "bg-blue-500/5",
      prediction: "IT Sector: +6.8% to +9.2%",
      confidence: 73,
      reasoning: [
        "Q4 earnings season starts next week",
        "Dollar weakening benefits IT exporters",
        "TCS, Infosys showing strong order books",
      ],
      impact: "₹14,500 - ₹19,800",
      impactColor: "text-accent-green",
      action: "Set Price Alert",
    },
    {
      title: "30-Day Forecast",
      icon: TrendingUp,
      borderColor: "border-purple-600 shadow-purple-500/20",
      bgColor: "bg-purple-500/5",
      prediction: "Energy Sector: -5.2% to -3.8%",
      confidence: 68,
      reasoning: [
        "Global crude oil prices rising",
        "Government may increase windfall tax",
        "OPEC+ production cuts affecting supply",
      ],
      impact: "₹4,200 - ₹6,800",
      impactColor: "text-red-500",
      action: "Rebalance Portfolio",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 border-t border-accent-green/10">
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-3xl font-bold text-foreground">AI Prediction Engine</h2>
        <div className="flex items-center gap-2 ml-4">
          <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
          <span className="text-sm text-accent-green font-semibold">Live</span>
        </div>
      </div>
      <p className="text-muted-foreground mb-10">Machine learning models analyzing 10,000+ global signals</p>

      {/* Prediction Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {predictions.map((pred, idx) => {
          const Icon = pred.icon;
          return (
            <div
              key={idx}
              className={`p-8 rounded-3xl border-2 ${pred.borderColor} ${pred.bgColor} backdrop-blur-sm min-h-80 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:scale-105`}
            >
              {/* Icon and Title */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Icon className="w-6 h-6 text-foreground" />
                  <span className="text-sm font-semibold text-muted-foreground">{pred.title}</span>
                </div>

                {/* Main Prediction */}
                <p className="text-2xl font-bold text-foreground mb-4">{pred.prediction}</p>

                {/* Confidence */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground">Confidence</span>
                    <span className="text-sm font-bold text-foreground">{pred.confidence}%</span>
                  </div>
                  <div className="h-2 bg-[#1a1f2e]/50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-green"
                      style={{ width: `${pred.confidence}%` }}
                    />
                  </div>
                </div>

                {/* Reasoning */}
                <div className="space-y-2 mb-6">
                  {pred.reasoning.map((reason, i) => (
                    <div key={i} className="flex gap-2">
                      <span className="text-accent-green font-bold mt-0.5">•</span>
                      <span className="text-sm text-muted-foreground">{reason}</span>
                    </div>
                  ))}
                </div>

                {/* Impact */}
                <div className={`px-4 py-3 rounded-xl bg-background/50 border border-accent-green/10 ${pred.impactColor} text-sm font-semibold`}>
                  Your holdings ({idx === 0 ? "25%" : idx === 1 ? "35%" : "15%"}) predicted:
                  <p className={`text-lg font-bold mt-1 ${pred.impactColor}`}>{pred.impact}</p>
                </div>
              </div>

              {/* Action Button */}
              <button className="mt-6 w-full py-2 px-4 border border-accent-green/30 text-accent-green rounded-lg hover:border-accent-green/60 hover:bg-accent-green/10 transition-all text-sm font-semibold">
                {pred.action}
              </button>
            </div>
          );
        })}
      </div>

      {/* Model Performance Stats */}
      <div className="bg-[#1a1f2e]/40 border border-accent-green/10 rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Radio className="w-5 h-5 text-accent-green" />
              <p className="text-2xl font-bold text-foreground">247</p>
            </div>
            <p className="text-sm text-muted-foreground">Predictions Today</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-5 h-5 rounded-full border-2 border-accent-green flex items-center justify-center text-xs">
                ✓
              </div>
              <p className="text-2xl font-bold text-accent-green">73.2%</p>
            </div>
            <p className="text-sm text-muted-foreground">Accuracy Rate</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
              <p className="text-2xl font-bold text-foreground">12,847</p>
            </div>
            <p className="text-sm text-muted-foreground">Users Protected</p>
          </div>
        </div>
      </div>
    </div>
  );
}
