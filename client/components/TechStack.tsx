export function TechStack() {
  const techs = [
    { name: "FinBERT", subtitle: "NLP", description: "Advanced natural language processing for market sentiment analysis" },
    { name: "LSTM Networks", subtitle: "Neural Networks", description: "Temporal pattern recognition and forecasting" },
    { name: "PyTorch", subtitle: "ML Framework", description: "Deep learning model training and inference" },
    { name: "Apache Kafka", subtitle: "Streaming", description: "Real-time data pipeline and event processing" },
    { name: "TimescaleDB", subtitle: "Time-Series DB", description: "High-performance metrics and historical data" },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-neon-green/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-bold text-center text-foreground mb-6 animate-fade-in-up">
          Powered by Cutting-Edge AI
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Built on enterprise-grade infrastructure designed for speed, reliability, and accuracy
        </p>

        {/* Tech logos grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
          {techs.map((tech, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl bg-card border border-neon-green/20 hover:border-neon-green/60 transition-all duration-300 hover:shadow-lg hover:neon-glow text-center animate-fade-in-up cursor-help"
              style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
              title={tech.description}
            >
              <div className="h-12 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-neon-green group-hover:scale-125 transition-transform">
                  {tech.name.charAt(0)}
                </span>
              </div>
              <p className="font-bold text-foreground text-sm">{tech.name}</p>
              <p className="text-xs text-neon-green mt-1">{tech.subtitle}</p>
              <p className="text-xs text-muted-foreground mt-3 hidden group-hover:block">
                {tech.description}
              </p>
            </div>
          ))}
        </div>

        {/* Data flow visualization */}
        <div className="p-8 rounded-2xl bg-card border border-neon-green/30 animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <h3 className="font-bold text-foreground mb-4 text-center">Data Processing Pipeline</h3>
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
            <span className="px-4 py-2 rounded-full bg-secondary text-muted-foreground">Data Collection</span>
            <span className="text-neon-green">→</span>
            <span className="px-4 py-2 rounded-full bg-secondary text-muted-foreground">Kafka Stream</span>
            <span className="text-neon-green">→</span>
            <span className="px-4 py-2 rounded-full bg-secondary text-muted-foreground">NLP Analysis</span>
            <span className="text-neon-green">→</span>
            <span className="px-4 py-2 rounded-full bg-secondary text-muted-foreground">LSTM Prediction</span>
            <span className="text-neon-green">→</span>
            <span className="px-4 py-2 rounded-full bg-secondary text-muted-foreground">User Alert</span>
          </div>
        </div>
      </div>
    </section>
  );
}
