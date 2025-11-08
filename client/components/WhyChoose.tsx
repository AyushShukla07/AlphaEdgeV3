import { AlertCircle, Coins, Brain, Lock, Smartphone } from "lucide-react";

export function WhyChoose() {
  const features = [
    {
      icon: AlertCircle,
      title: "Early Warning System",
      description: "Get alerts before market shifts happen, not after.",
    },
    {
      icon: Coins,
      title: "Multi-Asset Support",
      description: "Trade stocks, crypto, commodities, and more from one platform.",
    },
    {
      icon: Brain,
      title: "Adaptive Learning",
      description: "Our AI continuously improves predictions with every market cycle.",
    },
    {
      icon: Lock,
      title: "Privacy-First",
      description: "Your data is encrypted and never shared with third parties.",
    },
    {
      icon: Smartphone,
      title: "Seamless Integration",
      description: "Access insights on web, mobile, and desktop simultaneously.",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-foreground mb-16 animate-fade-in-up">
          Your Edge in the Unpredictable World of Finance.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-card border border-neon-green/20 hover:border-neon-green/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up group hover:neon-glow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="w-10 h-10 text-neon-green mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom highlight */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-neon-green/10 to-transparent border border-neon-green/30 text-center animate-fade-in-up neon-glow" style={{ animationDelay: "0.6s" }}>
          <h3 className="text-2xl font-bold text-foreground mb-2">
            The Difference is Predictive.
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            While others react to the market, AlphaEdge helps you predict and prepare.
            Get ahead. Stay ahead.
          </p>
        </div>
      </div>
    </section>
  );
}
