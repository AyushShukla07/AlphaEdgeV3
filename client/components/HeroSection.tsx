import { TrendingUp } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-background">
      {/* Animated background with gradient and charts */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/50">
        {/* Animated moving chart lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(111, 255, 155)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="rgb(111, 255, 155)" stopOpacity="0" />
            </linearGradient>
            <style>
              {`
                @keyframes chartMove {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(100%); }
                }
                .chart-line {
                  animation: chartMove 20s linear infinite;
                  stroke-width: 2;
                  fill: none;
                }
              `}
            </style>
          </defs>
          <path
            className="chart-line"
            d="M 0 700 Q 250 600 500 400 T 1000 200"
            stroke="url(#chartGradient)"
          />
          <path
            className="chart-line"
            d="M 0 800 Q 250 700 500 500 T 1000 300"
            stroke="url(#chartGradient)"
            style={{ animationDelay: "-10s" }}
          />
        </svg>

        {/* Floating circle data points */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-green/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "-2s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Fade-in animated text lines */}
        <div className="mb-8 space-y-3">
          <p
            className="text-lg sm:text-xl text-neon-green font-semibold animate-fade-in"
            style={{ animationDelay: "0s" }}
          >
            Predict the Markets Before They Move.
          </p>
          <p
            className="text-lg sm:text-xl text-neon-green/70 font-semibold animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            AI-Powered Insights. Real-Time Foresight.
          </p>
          <p
            className="text-base sm:text-lg text-muted-foreground animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            Welcome to AlphaEdge — Where Strategy Meets Precision.
          </p>
        </div>

        {/* Main Heading */}
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          Gain the Edge Before the Market Moves.
        </h1>

        {/* Subtext */}
        <p
          className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-in"
          style={{ animationDelay: "0.8s" }}
        >
          AlphaEdge uses AI-driven sentiment and sector analysis to predict
          financial market shifts before they happen — empowering smarter
          decisions for investors, traders, and institutions.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in"
          style={{ animationDelay: "1s" }}
        >
          <button className="px-8 py-4 bg-gradient-to-r from-neon-green to-neon-green/80 text-background rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 glow-button group">
            Try Demo Dashboard
            <TrendingUp className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border-2 border-neon-green text-neon-green rounded-full font-semibold hover:bg-neon-green/10 transition-all duration-300">
            Learn How It Works
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-neon-green"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
