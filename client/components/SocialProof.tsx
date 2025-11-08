import { useState, useEffect } from "react";
import { Star } from "lucide-react";

export function SocialProof() {
  const [stats, setStats] = useState({
    accuracy: 0,
    investors: 0,
    saved: 0,
    warning: 0,
  });

  useEffect(() => {
    const targets = { accuracy: 73.2, investors: 12847, saved: 4.2, warning: 18 };
    const intervals = Object.entries(targets).map(([key, target]) =>
      setInterval(() => {
        setStats((prev) => ({
          ...prev,
          [key]: prev[key as keyof typeof prev] < target ? prev[key as keyof typeof prev] + target / 50 : target,
        }));
      }, 30)
    );
    return () => intervals.forEach(clearInterval);
  }, []);

  const testimonials = [
    {
      name: "Priya S.",
      location: "Bangalore",
      text: "AlphaEdge warned me about the tech sector dip. Saved ₹45,000 by moving to defensive stocks.",
      verified: true,
      rating: 5,
    },
    {
      name: "Rajesh K.",
      location: "Mumbai",
      text: "The AI predictions are eerily accurate. Made ₹2.3L in just 3 weeks using AlphaEdge signals.",
      verified: true,
      rating: 5,
    },
    {
      name: "Anjali M.",
      location: "Delhi",
      text: "Finally, a tool that actually understands the Indian markets. Game changer for my portfolio.",
      verified: true,
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-16 animate-fade-in-up">
          Built on Trust,
          <br />
          <span className="text-neon-green">Proven by Results</span>
        </h2>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-card border border-neon-green/30 text-center hover:border-neon-green/60 transition-all animate-fade-in-up">
            <p className="text-4xl font-bold text-neon-green mb-2">
              {Math.round(stats.accuracy * 10) / 10}%
            </p>
            <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-neon-green/30 text-center hover:border-neon-green/60 transition-all animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <p className="text-4xl font-bold text-neon-green mb-2 flex items-center justify-center gap-2">
              {Math.round(stats.investors).toLocaleString()}
              <span className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
            </p>
            <p className="text-sm text-muted-foreground">Active Investors</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-neon-green/30 text-center hover:border-neon-green/60 transition-all animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <p className="text-4xl font-bold text-neon-green mb-2">₹{Math.round(stats.saved)}.2 Cr</p>
            <p className="text-sm text-muted-foreground">Saved for Users</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-neon-green/30 text-center hover:border-neon-green/60 transition-all animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <p className="text-4xl font-bold text-neon-green mb-2">{Math.round(stats.warning)}-24H</p>
            <p className="text-sm text-muted-foreground">Early Warning Time</p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-neon-green/30 hover:border-neon-green/60 transition-all duration-300 hover:shadow-lg hover:neon-glow animate-fade-in-up"
                style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-neon-green text-neon-green" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>

                {/* Author */}
                <div className="flex items-center justify-between pt-4 border-t border-neon-green/20">
                  <div>
                    <p className="font-semibold text-foreground flex items-center gap-1">
                      {testimonial.name}
                      {testimonial.verified && <span className="text-neon-green text-sm">✓</span>}
                    </p>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-secondary border border-neon-green/30" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
