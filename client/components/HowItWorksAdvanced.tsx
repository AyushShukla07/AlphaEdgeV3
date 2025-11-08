import { Globe, Brain, TrendingUp, Smartphone, CheckCircle2 } from "lucide-react";

export function HowItWorksAdvanced() {
  const steps = [
    {
      time: "00:00",
      title: "Event Happens",
      description: "Elon tweets about Dogecoin",
      icon: Globe,
    },
    {
      time: "00:02",
      title: "AI Analyzes",
      description: "FinBERT processes sentiment + historical patterns",
      icon: Brain,
    },
    {
      time: "00:05",
      title: "Prediction Generated",
      description: "85% confidence: +10-25% in 2-6 hours",
      icon: TrendingUp,
    },
    {
      time: "00:07",
      title: "You Get Alert",
      description: "YOUR portfolio impact: +₹600 predicted",
      icon: Smartphone,
    },
    {
      time: "04:00",
      title: "Market Moves",
      description: "Dogecoin +22% • Your gain: ₹650",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="dots" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="1" fill="rgb(111, 255, 155)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-6 animate-fade-in-up">
          From Global Chaos to Personal Clarity
          <br />
          <span className="text-neon-green">in Seconds</span>
        </h2>

        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Real data counter showing "Analyzed: 847 articles, 12.3K tweets"
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-green/30 to-transparent" style={{ animationTimeline: "view()" }}>
            <div className="h-full bg-gradient-to-r from-transparent via-neon-green to-transparent animate-pulse-slow" style={{ animationDelay: "2s" }} />
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-5 gap-4 relative">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="group animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  {/* Step circle */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-card to-secondary border-2 border-neon-green/40 group-hover:border-neon-green flex items-center justify-center shadow-lg transition-all duration-300 group-hover:shadow-neon-green/40 group-hover:scale-110">
                      <Icon className="w-10 h-10 text-neon-green" />
                    </div>
                    {/* Time badge */}
                    <div className="absolute -top-6 right-4 px-3 py-1 bg-neon-green text-background text-xs font-bold rounded-full">
                      {step.time}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>

                  {/* Arrow (hidden on last item) */}
                  {idx < steps.length - 1 && (
                    <div className="hidden md:flex justify-end mt-6 -mr-6">
                      <div className="text-neon-green/40 text-2xl">→</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Data stats */}
        <div className="mt-16 p-6 rounded-2xl bg-card border border-neon-green/30 text-center animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <p className="text-neon-green font-bold text-lg">
            Analyzed: <span className="text-white">847 articles</span> • <span className="text-white">12.3K tweets</span> • <span className="text-white">2.1M market signals</span>
          </p>
        </div>
      </div>
    </section>
  );
}
