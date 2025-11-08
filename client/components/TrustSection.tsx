import { Lock, User, Zap } from "lucide-react";

export function TrustSection() {
  const trustPoints = [
    {
      icon: Lock,
      title: "Explainable AI",
      description:
        "Every prediction includes its reasoning and data sources for total transparency.",
    },
    {
      icon: User,
      title: "User-Controlled Portfolios",
      description:
        "You stay in control — AlphaEdge only suggests, never executes.",
    },
    {
      icon: Zap,
      title: "Real-Time Confidence Scores",
      description:
        "See how confident the system is in every forecast — no black box.",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-foreground mb-16 animate-fade-in-up">
          How AlphaEdge Builds Trust in Every Prediction.
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-card border border-neon-green/20 hover:border-neon-green/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-fade-in-up hover:neon-glow"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="mb-4">
                  <Icon className="w-12 h-12 text-neon-green group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {point.title}
                </h3>
                <p className="text-muted-foreground">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
