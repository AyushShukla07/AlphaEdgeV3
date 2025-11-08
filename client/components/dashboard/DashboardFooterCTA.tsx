import { Crown } from "lucide-react";

export function DashboardFooterCTA() {
  return (
    <div className="border-t border-accent-green/10">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Headline */}
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent-green bg-clip-text text-transparent">
          Unlock Premium Intelligence
        </h2>

        {/* Subheadline */}
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Get real-time alerts, unlimited predictions, and portfolio sync
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {["Real-time Alerts", "Portfolio Sync", "API Access", "Priority Support"].map((feature, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-full bg-[#1a1f2e] border border-accent-green/15 text-foreground text-sm font-semibold flex items-center gap-2"
            >
              ✅ {feature}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button className="px-10 py-4 bg-gradient-to-r from-accent-green to-[#4ade80] text-background font-bold rounded-xl hover:shadow-2xl hover:shadow-accent-green/40 hover:scale-110 transition-all duration-200 flex items-center justify-center gap-2 mx-auto text-lg mb-4 group">
          <Crown className="w-6 h-6 group-group-hover:scale-110 transition-transform" />
          Upgrade to Pro
        </button>

        {/* Pricing Note */}
        <p className="text-muted-foreground text-sm">
          Starting at ₹299/month • 14-day free trial
        </p>
      </div>
    </div>
  );
}
