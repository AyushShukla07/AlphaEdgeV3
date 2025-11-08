import { Lock, Zap, Smartphone, Flag } from "lucide-react";
import { useState } from "react";

export function FinalCTA() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20 relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(111, 255, 155)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-6xl sm:text-7xl font-bold text-foreground mb-6 animate-fade-in-up">
          <span className="bg-gradient-to-r from-neon-green via-foreground to-neon-green bg-clip-text text-transparent">
            Don't React. Predict.
          </span>
        </h2>

        <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Join 12,000+ investors who see the market before it moves
        </p>

        {/* Email signup */}
        <form onSubmit={handleSubmit} className="mb-8 animate-fade-in-up flex flex-col sm:flex-row gap-3 max-w-md mx-auto" style={{ animationDelay: "0.4s" }}>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-6 py-3 rounded-full bg-card border border-neon-green/30 text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-green transition-colors"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-neon-green to-neon-green/80 text-background rounded-full font-semibold hover:shadow-lg transition-all duration-300 glow-button whitespace-nowrap"
          >
            {isSubmitted ? "✓ Sent!" : "Get Started"}
          </button>
        </form>

        {/* Small text */}
        <p className="text-sm text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          No credit card required • 14-day free trial • Cancel anytime
        </p>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card border border-neon-green/20">
            <Lock className="w-6 h-6 text-neon-green" />
            <span className="text-xs font-semibold text-foreground">256-bit Encryption</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card border border-neon-green/20">
            <Zap className="w-6 h-6 text-neon-green" />
            <span className="text-xs font-semibold text-foreground">99.9% Uptime</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card border border-neon-green/20">
            <Smartphone className="w-6 h-6 text-neon-green" />
            <span className="text-xs font-semibold text-foreground">iOS & Android</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card border border-neon-green/20">
            <Flag className="w-6 h-6 text-neon-green" />
            <span className="text-xs font-semibold text-foreground">SEBI Compliant</span>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <button className="px-8 py-4 bg-gradient-to-r from-neon-green to-neon-green/80 text-background rounded-full font-bold hover:shadow-lg transition-all duration-300 glow-button animate-glow-pulse">
            Start Your Free Trial Now
          </button>
        </div>
      </div>
    </section>
  );
}
