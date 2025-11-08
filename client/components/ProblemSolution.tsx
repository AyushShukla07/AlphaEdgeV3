import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";

export function ProblemSolution() {
  const comparisons = [
    {
      title: "React AFTER crashes",
      title2: "Generic market news",
      title3: "Predict BEFORE impact",
    },
    {
      title: "Information overload",
      title2: "No personalization",
      title3: "Custom portfolio alerts",
    },
    {
      title: "Miss early signals",
      title2: "Delayed by hours",
      title3: "Real-time AI analysis",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-16 animate-fade-in-up">
          The Market Doesn't Wait.
          <br />
          <span className="text-neon-green">Why Should Your Intelligence?</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Traditional Investing */}
          <div className="group p-8 rounded-2xl bg-card border border-red-500/20 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in-up">
            <AlertCircle className="w-12 h-12 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-foreground mb-6">Traditional Investing</h3>
            <ul className="space-y-3">
              {comparisons.map((item, idx) => (
                <li key={idx} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="text-red-500 mt-1">❌</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Current Tools */}
          <div className="group p-8 rounded-2xl bg-card border border-yellow-500/20 hover:border-yellow-500/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-foreground mb-6">Current Tools</h3>
            <ul className="space-y-3">
              {comparisons.map((item, idx) => (
                <li key={idx} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">⚠️</span>
                  <span>{item.title2}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AlphaEdge */}
          <div className="group p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 border-2 border-neon-green/60 hover:border-neon-green transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:shadow-neon-green/30 animate-fade-in-up neon-glow" style={{ animationDelay: "0.2s" }}>
            <CheckCircle2 className="w-12 h-12 text-neon-green mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-neon-green mb-6">AlphaEdge</h3>
            <ul className="space-y-3">
              {comparisons.map((item, idx) => (
                <li key={idx} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="text-neon-green mt-1">✅</span>
                  <span>{item.title3}</span>
                </li>
              ))}
            </ul>

            {/* Badge */}
            <div className="mt-6 pt-6 border-t border-neon-green/20">
              <span className="inline-block px-3 py-1 bg-neon-green/20 text-neon-green text-xs font-bold rounded-full">
                RECOMMENDED
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
