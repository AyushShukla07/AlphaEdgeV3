import { TrendingUp, Brain, Shield, Zap } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: TrendingUp,
      title: "Predictive Portfolio Analytics",
      description:
        "Get market trend forecasts and asset movement probabilities powered by advanced AI models.",
    },
    {
      icon: Brain,
      title: "Smart Budgeting Engine",
      description:
        "AI that adjusts your budget dynamically based on spending behavior and financial goals.",
    },
    {
      icon: Shield,
      title: "Sentiment Intelligence",
      description:
        "Aggregates real-time news sentiment and social signals to highlight risk factors.",
    },
    {
      icon: Zap,
      title: "Risk Heatmaps",
      description:
        "Identify global financial sectors with potential losses or opportunities at a glance.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            What is <span className="text-neon-green">AlphaEdge?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl">
            AlphaEdge is redefining personal finance through predictive
            intelligence. Our system analyzes global financial data, crypto
            markets, and sectoral indicators to forecast trends, helping users
            make smarter financial decisions backed by real-time AI insights.
          </p>
        </div>

        {/* Core Offerings */}
        <div className="mb-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
            Core Offerings
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:border-neon-green transition-colors animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-8 h-8 text-neon-green mb-4" />
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why AlphaEdge */}
        <div className="mb-20 bg-card border border-border rounded-lg p-8 animate-fade-in-up">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
            Why AlphaEdge?
          </h3>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-neon-green font-bold">✓</span>
              <span>
                <strong className="text-foreground">Transparency in predictions</strong> with source tracing to understand how
                recommendations are generated.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon-green font-bold">✓</span>
              <span>
                <strong className="text-foreground">Integrates macro-economic and micro-financial data</strong> for comprehensive market insights.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon-green font-bold">✓</span>
              <span>
                <strong className="text-foreground">Reinforced with blockchain verification</strong> for data integrity and security.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon-green font-bold">✓</span>
              <span>
                <strong className="text-foreground">Designed for all users</strong> — individuals, investors, and financial analysts.
              </span>
            </li>
          </ul>
        </div>

        {/* Technology Stack */}
        <div className="animate-fade-in-up">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
            Technology Stack
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Backend</h4>
              <p className="text-muted-foreground">
                AI/ML prediction models built with Python, TensorFlow, and NLP
                for advanced market analysis.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Security</h4>
              <p className="text-muted-foreground">
                Secure blockchain-backed data validation ensuring data
                integrity and user privacy.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Frontend</h4>
              <p className="text-muted-foreground">
                React-based front-end for fluid interactivity and responsive user experience.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">API</h4>
              <p className="text-muted-foreground">
                RESTful APIs for real-time data streams and seamless integration.
              </p>
            </div>
          </div>
        </div>

        {/* Personalized Insights */}
        <div className="mt-20 bg-gradient-to-r from-neon-green/10 to-transparent border border-neon-green/20 rounded-lg p-8 animate-fade-in-up">
          <h3 className="text-2xl font-bold text-foreground mb-3">
            Personalized Insights Dashboard
          </h3>
          <p className="text-muted-foreground">
            Get tailored recommendations and reports generated via machine
            learning, customized to your financial profile and investment
            objectives. Our AI continuously learns from market trends and your
            preferences to deliver increasingly accurate insights over time.
          </p>
        </div>
      </div>
    </section>
  );
}
