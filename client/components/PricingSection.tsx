import { Check } from "lucide-react";

export function PricingSection() {
  const tiers = [
    {
      name: "Explorer",
      badge: null,
      features: [
        "3 alerts/week",
        "Basic sector predictions",
        "24-hour delayed insights",
        "Mobile app access",
      ],
      cta: "Start Free",
      highlight: false,
    },
    {
      name: "Professional",
      badge: "Most Popular",
      features: [
        "Unlimited real-time alerts",
        "Portfolio sync",
        "Confidence analytics",
        "What-if simulator",
        "Priority support",
        "Custom watchlists",
      ],
      cta: "Start 14-Day Trial",
      highlight: true,
    },
    {
      name: "Enterprise",
      badge: null,
      features: [
        "Everything in Pro",
        "API access",
        "Custom models",
        "Dedicated account manager",
        "SLA guarantee",
        "Team management",
      ],
      cta: "Contact Sales",
      highlight: false,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-6 animate-fade-in-up">
          Choose Your Intelligence Level
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Simple, transparent pricing. No hidden fees. Cancel anytime.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`group relative p-8 rounded-2xl transition-all duration-300 animate-fade-in-up ${
                tier.highlight
                  ? "border-2 border-neon-green bg-gradient-to-br from-card to-background hover:shadow-lg hover:neon-glow hover:scale-105"
                  : "border border-neon-green/20 bg-card hover:border-neon-green/60 hover:shadow-lg hover:scale-105"
              }`}
              style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
            >
              {/* Popular badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-4 py-1 rounded-full bg-neon-green text-background text-xs font-bold animate-glow-pulse">
                    {tier.badge}
                  </div>
                </div>
              )}

              {/* Tier name */}
              <h3 className="text-2xl font-bold text-foreground mb-6">{tier.name}</h3>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-start gap-3 text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: `${0.4 + idx * 0.1 + fidx * 0.05}s` }}>
                    <Check className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  tier.highlight
                    ? "bg-gradient-to-r from-neon-green to-neon-green/80 text-background hover:shadow-lg hover:shadow-neon-green/50 glow-button"
                    : "border border-neon-green/40 text-foreground hover:bg-neon-green/10"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ hint */}
        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <p className="text-muted-foreground">
            Not sure which plan? <button className="text-neon-green font-semibold hover:underline">Compare features</button> or{" "}
            <button className="text-neon-green font-semibold hover:underline">schedule a demo</button>
          </p>
        </div>
      </div>
    </section>
  );
}
