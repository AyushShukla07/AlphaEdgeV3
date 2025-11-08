import { Zap, Target, BarChart3, Calculator, Eye, Smartphone } from "lucide-react";

export function FeatureShowcase() {
  const features = [
    {
      icon: Zap,
      title: "Lightning-Fast Signals",
      description: "Detect market-moving events in 2-5 minutes before others react",
      color: "from-yellow-500/20 to-transparent",
    },
    {
      icon: Target,
      title: "Personalized Predictions",
      description: "YOUR portfolio, YOUR risk tolerance, YOUR opportunity set",
      color: "from-red-500/20 to-transparent",
    },
    {
      icon: BarChart3,
      title: "Sector Heatmaps",
      description: "Visualize all 15 sectors at a glance with color-coded intensity",
      color: "from-blue-500/20 to-transparent",
    },
    {
      icon: Calculator,
      title: "What-If Simulator",
      description: "See exactly how past predictions would've affected YOUR portfolio",
      color: "from-purple-500/20 to-transparent",
    },
    {
      icon: Eye,
      title: "Transparent AI",
      description: "See data sources, confidence scores, and the reasoning behind predictions",
      color: "from-pink-500/20 to-transparent",
    },
    {
      icon: Smartphone,
      title: "Mobile + Desktop Sync",
      description: "Seamless experience across iOS, Android, web, and desktop apps",
      color: "from-cyan-500/20 to-transparent",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-16 animate-fade-in-up">
          Enterprise-Grade Features
          <br />
          <span className="text-neon-green">For Every Investor</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className={`group p-8 rounded-2xl bg-gradient-to-br ${feature.color} border border-neon-green/20 hover:border-neon-green/60 transition-all duration-300 hover:shadow-lg hover:-translate-y-3 hover:neon-glow animate-fade-in-up cursor-pointer`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <Icon className="w-12 h-12 text-neon-green mb-4 group-hover:scale-125 group-hover:animate-pulse transition-transform" />
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 bg-neon-green blur-2xl -z-10 transition-opacity" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
