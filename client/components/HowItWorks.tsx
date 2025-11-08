import { Database, Brain, Zap, Bell } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Database,
      title: "Collect Global Data",
      description:
        "Financial news, crypto trends, social media, and market stats from thousands of sources.",
    },
    {
      icon: Brain,
      title: "Analyze Context & Sentiment",
      description:
        "NLP models detect tone, risk factors, and emerging opportunities in real time.",
    },
    {
      icon: Zap,
      title: "Predict Sector Movements",
      description:
        "AI models simulate rise/fall probabilities for each sector and asset class.",
    },
    {
      icon: Bell,
      title: "Deliver Real-Time Alerts",
      description:
        "Dashboard & push notifications keep you informed and ready to act fast.",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-background border-t border-neon-green/20">
      {/* Animated connecting lines */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 300">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(111, 255, 155)" stopOpacity="0" />
              <stop offset="50%" stopColor="rgb(111, 255, 155)" stopOpacity="1" />
              <stop offset="100%" stopColor="rgb(111, 255, 155)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="50" y1="150" x2="950" y2="150" stroke="url(#lineGradient)" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-foreground mb-16 animate-fade-in-up">
          How AlphaEdge Works
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step number circle */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-neon-green text-background font-bold flex items-center justify-center text-lg shadow-lg group-hover:scale-110 transition-transform neon-glow">
                  {index + 1}
                </div>

                {/* Card */}
                <div className="p-6 rounded-2xl bg-card border border-neon-green/20 hover:border-neon-green/50 transition-all duration-300 h-full flex flex-col group-hover:shadow-lg group-hover:neon-glow">
                  <Icon className="w-10 h-10 text-neon-green mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm flex-1">
                    {step.description}
                  </p>
                </div>

                {/* Connecting arrow (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                    <div className="w-6 h-6 text-neon-green/40 group-hover:text-neon-green transition-colors">
                      →
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            From data collection to actionable insights, every step is designed
            for speed, accuracy, and transparency. Experience financial
            intelligence that works.
          </p>
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-green to-neon-green/80 text-background font-semibold hover:shadow-lg transition-all duration-300 glow-button">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}
