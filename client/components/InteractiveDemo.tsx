import { useState } from "react";

export function InteractiveDemo() {
  const [selectedSector, setSelectedSector] = useState("Banking");
  const [investmentAmount, setInvestmentAmount] = useState(10000);
  const [timeframe, setTimeframe] = useState("24h");

  const sectors = {
    Banking: { change: 3.2, confidence: 85 },
    IT: { change: -1.4, confidence: 72 },
    Energy: { change: 5.7, confidence: 91 },
    Pharma: { change: 2.1, confidence: 78 },
    Auto: { change: -0.8, confidence: 65 },
    Retail: { change: 1.5, confidence: 70 },
    Metals: { change: 4.3, confidence: 88 },
    Crypto: { change: 8.2, confidence: 82 },
  };

  const selectedData = sectors[selectedSector as keyof typeof sectors];
  const predictedGain = (investmentAmount * selectedData.change) / 100;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-4 animate-fade-in-up">
          See AlphaEdge in Action
        </h2>
        <p className="text-center text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Interactive demo: click sectors, adjust amounts, see predictions
        </p>

        <div className="grid lg:grid-cols-2 gap-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          {/* Left: Dashboard */}
          <div className="rounded-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
            <div className="relative p-8 border border-neon-green/40 group-hover:border-neon-green/60 rounded-2xl bg-gradient-to-br from-card/50 to-background/50 transition-all duration-300 neon-glow">
              {/* Sector Heatmap */}
              <h3 className="text-lg font-bold text-foreground mb-4">Sector Heatmap</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {Object.entries(sectors).map(([name, data]) => (
                  <button
                    key={name}
                    onClick={() => setSelectedSector(name)}
                    className={`p-4 rounded-xl transition-all duration-300 ${
                      selectedSector === name
                        ? "bg-neon-green/30 border-2 border-neon-green"
                        : "bg-secondary border border-neon-green/20 hover:border-neon-green/40"
                    }`}
                  >
                    <p className="text-xs font-semibold text-foreground mb-1">{name}</p>
                    <p className={`font-bold ${data.change > 0 ? "text-neon-green" : "text-red-400"}`}>
                      {data.change > 0 ? "+" : ""}{data.change}%
                    </p>
                  </button>
                ))}
              </div>

              {/* Alerts */}
              <div className="border-t border-neon-green/20 pt-4">
                <h4 className="text-sm font-bold text-foreground mb-3">Live Alerts</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50">
                    <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                    <span className="text-xs text-muted-foreground">
                      <span className="text-neon-green font-semibold">{selectedSector}</span> sector showing bullish signals
                    </span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50">
                    <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                    <span className="text-xs text-muted-foreground">
                      Confidence: <span className="text-neon-green font-semibold">{selectedData.confidence}%</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simulator Controls */}
          <div className="space-y-6">
            {/* Investment Amount */}
            <div className="p-6 rounded-2xl bg-card border border-neon-green/30 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Investment Amount (₹)
              </label>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-neon-green"
              />
              <p className="text-2xl font-bold text-neon-green mt-3">₹{investmentAmount.toLocaleString()}</p>
            </div>

            {/* Timeframe */}
            <div className="p-6 rounded-2xl bg-card border border-neon-green/30 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
              <label className="block text-sm font-semibold text-foreground mb-3">
                Timeframe
              </label>
              <div className="flex gap-3">
                {["24h", "7d", "30d"].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                      timeframe === tf
                        ? "bg-neon-green text-background"
                        : "bg-secondary border border-neon-green/20 text-foreground hover:border-neon-green/40"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Prediction Result */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-neon-green/20 to-transparent border-2 border-neon-green/50 animate-fade-in-up neon-glow" style={{ animationDelay: "1s" }}>
              <p className="text-sm text-muted-foreground mb-1">Predicted Gain (in {timeframe})</p>
              <p className="text-4xl font-bold text-neon-green">
                {predictedGain > 0 ? "+" : ""}₹{Math.abs(Math.round(predictedGain)).toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Based on {selectedData.confidence}% confidence score
              </p>

              {/* Confidence meter */}
              <div className="mt-6 pt-6 border-t border-neon-green/30">
                <p className="text-xs text-muted-foreground mb-2">AI Confidence</p>
                <div className="w-full h-3 rounded-full bg-secondary/50 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-green to-neon-green/60 transition-all duration-500"
                    style={{ width: `${selectedData.confidence}%` }}
                  />
                </div>
                <p className="text-sm font-bold text-neon-green mt-2">{selectedData.confidence}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
