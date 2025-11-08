import { Globe, TrendingUp, Zap, Shield } from "lucide-react";

export function WhatWeBuilding() {
  const dataPoints = [
    { icon: Globe, label: "Global Data" },
    { icon: TrendingUp, label: "Market Trends" },
    { icon: Zap, label: "Real-Time" },
    { icon: Shield, label: "Secure" },
  ];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-background">
      <div className="absolute inset-0 section-gradient" />
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(111, 255, 155)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="rgb(111, 255, 155)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="2" fill="url(#networkGradient)" />
          <circle cx="900" cy="200" r="2" fill="url(#networkGradient)" />
          <circle cx="500" cy="500" r="3" fill="url(#networkGradient)" />
          <circle cx="200" cy="800" r="2" fill="url(#networkGradient)" />
          <circle cx="800" cy="700" r="2" fill="url(#networkGradient)" />
          <line x1="100" y1="100" x2="500" y2="500" stroke="url(#networkGradient)" strokeWidth="1" />
          <line x1="500" y1="500" x2="900" y2="200" stroke="url(#networkGradient)" strokeWidth="1" />
          <line x1="500" y1="500" x2="200" y2="800" stroke="url(#networkGradient)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-foreground mb-6 animate-fade-in-up">
          Reinventing Financial Intelligence with Predictive Analytics.
        </h2>

        <p className="text-center text-muted-foreground max-w-3xl mx-auto text-lg mb-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          AlphaEdge scans thousands of global data points — from financial news
          to social media trends — to identify early signals of market movement.
        </p>

        <p className="text-center text-muted-foreground max-w-3xl mx-auto text-lg mb-16 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          We empower investors with actionable insights, real-time dashboards,
          and confidence scores so you can act faster, smarter, and ahead of the curve.
        </p>

        {/* Data source icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {dataPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-card border border-neon-green/20 hover:border-neon-green/50 transition-all duration-300 text-center cursor-pointer animate-fade-in-up hover:neon-glow"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <Icon className="w-8 h-8 mx-auto text-neon-green mb-3 group-hover:scale-110 group-hover:animate-pulse transition-transform" />
                <p className="font-semibold text-foreground text-sm">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
