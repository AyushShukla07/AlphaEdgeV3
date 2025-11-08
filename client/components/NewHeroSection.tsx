import { useState, useEffect } from "react";
import { Play } from "lucide-react";

export function NewHeroSection() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (counter < 10000) {
      const timer = setTimeout(() => setCounter(counter + 300), 50);
      return () => clearTimeout(timer);
    }
  }, [counter]);

  return (
    <section className="relative min-h-screen pt-16 flex items-center justify-center overflow-hidden bg-background">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-[#0f1419] to-[#1a1f2e]" />

      {/* Animated geometric shapes */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(111, 255, 155)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="rgb(111, 255, 155)" stopOpacity="0" />
            </linearGradient>
            <style>
              {`
                @keyframes floatShape {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-30px); }
                }
                .float-shape {
                  animation: floatShape 6s ease-in-out infinite;
                }
                .float-shape:nth-child(2) { animation-delay: -2s; }
                .float-shape:nth-child(3) { animation-delay: -4s; }
              `}
            </style>
          </defs>
          {/* Hexagon shapes */}
          <g className="float-shape" opacity="0.15">
            <polygon points="100,50 150,25 200,50 200,100 150,125 100,100" stroke="url(#hexGradient)" strokeWidth="2" fill="none" />
          </g>
          <g className="float-shape" opacity="0.1">
            <polygon points="1050,200 1100,175 1150,200 1150,250 1100,275 1050,250" stroke="url(#hexGradient)" strokeWidth="2" fill="none" />
          </g>
          <g className="float-shape" opacity="0.12">
            <polygon points="300,600 350,575 400,600 400,650 350,675 300,650" stroke="url(#hexGradient)" strokeWidth="2" fill="none" />
          </g>
          {/* Lines */}
          <line x1="0" y1="200" x2="1200" y2="200" stroke="url(#hexGradient)" strokeWidth="1" opacity="0.1" />
          <line x1="600" y1="0" x2="600" y2="800" stroke="url(#hexGradient)" strokeWidth="1" opacity="0.1" />
        </svg>
      </div>

      {/* Particle network effect */}
      <div className="absolute inset-0">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Particles */}
          {[...Array(20)].map((_, i) => (
            <circle
              key={i}
              cx={Math.random() * 1200}
              cy={Math.random() * 800}
              r="2"
              fill="rgb(111, 255, 155)"
              opacity="0.2"
              filter="url(#glow)"
            />
          ))}
          {/* Connecting lines */}
          {[...Array(15)].map((_, i) => (
            <line
              key={`line-${i}`}
              x1={Math.random() * 1200}
              y1={Math.random() * 800}
              x2={Math.random() * 1200}
              y2={Math.random() * 800}
              stroke="rgb(111, 255, 155)"
              strokeWidth="0.5"
              opacity="0.1"
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Animated headline - word by word */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight">
            <span className="inline-block animate-fade-in text-foreground" style={{ animationDelay: "0s" }}>
              See
            </span>
            {" "}
            <span className="inline-block animate-fade-in text-neon-green" style={{ animationDelay: "0.2s" }}>
              Market
            </span>
            {" "}
            <span className="inline-block animate-fade-in text-foreground" style={{ animationDelay: "0.4s" }}>
              Moves
            </span>
            <br />
            <span className="inline-block animate-fade-in text-foreground" style={{ animationDelay: "0.6s" }}>
              Before
            </span>
            {" "}
            <span className="inline-block animate-fade-in text-neon-green" style={{ animationDelay: "0.8s" }}>
              They
            </span>
            {" "}
            <span className="inline-block animate-fade-in text-foreground" style={{ animationDelay: "1s" }}>
              Happen
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "1.2s" }}>
            AI-powered predictions that analyze{" "}
            <span className="text-neon-green font-semibold">{counter.toLocaleString()}+</span> global
            signals daily to warn you of sector movements{" "}
            <span className="text-neon-green font-semibold">6-24 hours</span> before mainstream markets react
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-fade-in" style={{ animationDelay: "1.4s" }}>
            <button className="px-8 py-4 bg-gradient-to-r from-neon-green to-neon-green/80 text-background rounded-full font-bold hover:shadow-lg hover:shadow-neon-green/50 transition-all duration-300 glow-button group animate-glow-pulse">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-neon-green text-neon-green rounded-full font-semibold hover:bg-neon-green/10 transition-all duration-300 flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch 2-Min Demo
            </button>
          </div>

          {/* Social proof badge */}
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-card border border-neon-green/30 animate-fade-in" style={{ animationDelay: "1.6s" }}>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span className="text-sm text-foreground font-semibold">73% prediction accuracy</span>
            </div>
            <div className="w-px h-6 bg-neon-green/20" />
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-green"></span>
              </span>
              <span className="text-sm text-muted-foreground">12,000+ active investors</span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="mt-12 animate-fade-in" style={{ animationDelay: "1.8s" }}>
            <div className="relative rounded-2xl overflow-hidden group">
              {/* Glass morphism effect */}
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
              <div className="relative p-6 border border-neon-green/30 group-hover:border-neon-green/60 transition-all duration-300 rounded-2xl bg-gradient-to-br from-card/50 to-background/50">
                {/* Mock dashboard content */}
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex justify-between items-center pb-4 border-b border-neon-green/20">
                    <h3 className="text-lg font-bold text-foreground">Live Sector Heatmap</h3>
                    <span className="text-xs text-neon-green">Real-time</span>
                  </div>

                  {/* Sector grid */}
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {["Banking", "IT", "Energy", "Pharma", "Auto", "Retail", "Metals", "Crypto"].map((sector) => (
                      <div
                        key={sector}
                        className="p-3 rounded-lg bg-secondary/50 border border-neon-green/20 hover:border-neon-green/50 cursor-pointer transition-all group/cell animate-fade-in-up"
                        style={{ animationDelay: `${Math.random() * 0.5}s` }}
                      >
                        <p className="text-xs font-semibold text-foreground mb-1">{sector}</p>
                        <p className="text-sm text-neon-green group-hover/cell:text-neon-green font-bold">
                          +{Math.floor(Math.random() * 8)}%
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Alert notifications */}
                  <div className="pt-4 border-t border-neon-green/20 space-y-2">
                    <div className="flex items-center gap-2 text-sm animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                      <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      <span className="text-muted-foreground">
                        <span className="text-neon-green font-semibold">Banking +3.2%</span> sector bullish signal detected
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                      <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      <span className="text-muted-foreground">
                        Your portfolio impact: <span className="text-neon-green font-semibold">+₹1,250</span> (estimated)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
