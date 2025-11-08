import { Monitor, Smartphone } from "lucide-react";

export function AccessAnywhere() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-foreground mb-6 animate-fade-in-up">
          Access Anywhere, Anytime.
        </h2>

        <p className="text-center text-muted-foreground max-w-3xl mx-auto text-lg mb-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Monitor your portfolio, insights, and alerts seamlessly across devices.
          Stay connected to your financial strategy whether you're at your desk
          or on the go.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Desktop mockup */}
          <div
            className="rounded-2xl border border-neon-green/30 bg-card p-4 shadow-2xl animate-fade-in-up group hover:border-neon-green/50 transition-all duration-300 neon-glow"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="rounded-lg bg-secondary p-8 h-80 flex flex-col items-center justify-center group-hover:shadow-lg transition-all">
              <Monitor className="w-16 h-16 text-neon-green/40 mb-4 group-hover:scale-110 group-hover:text-neon-green transition-all" />
              <p className="text-foreground font-semibold">Desktop Dashboard</p>
              <p className="text-xs text-muted-foreground mt-2">Full-featured analytics</p>
            </div>
          </div>

          {/* Mobile mockup */}
          <div
            className="rounded-2xl border border-neon-green/30 bg-card p-4 shadow-2xl animate-fade-in-up group hover:border-neon-green/50 transition-all duration-300 neon-glow"
            style={{ animationDelay: "0.6s" }}
          >
            <div className="rounded-lg bg-secondary p-4 h-80 flex flex-col items-center justify-center group-hover:shadow-lg transition-all">
              <Smartphone className="w-16 h-16 text-neon-green/40 mb-4 group-hover:scale-110 group-hover:text-neon-green transition-all" />
              <p className="text-foreground font-semibold">Mobile App</p>
              <p className="text-xs text-muted-foreground mt-2">Alerts on the go</p>
            </div>
          </div>
        </div>

        {/* Features list */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <div className="text-center">
            <div className="text-3xl font-bold text-neon-green mb-2">Real-Time</div>
            <p className="text-muted-foreground">Instant notifications for market-moving events</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-neon-green mb-2">Sync</div>
            <p className="text-muted-foreground">All devices stay perfectly in sync</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-neon-green mb-2">Secure</div>
            <p className="text-muted-foreground">Bank-level encryption on all platforms</p>
          </div>
        </div>
      </div>
    </section>
  );
}
