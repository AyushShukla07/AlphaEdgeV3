import { LinkIcon, ShieldCheck } from "lucide-react";

export function PortfolioConnection() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Portfolio Connection Container */}
      <div className="border-2 border-dashed border-accent-green/30 rounded-3xl bg-gradient-to-br from-[#1a1f2e] to-background p-12 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-accent-green/20 border-2 border-accent-green/50 flex items-center justify-center animate-pulse">
            <LinkIcon className="w-10 h-10 text-accent-green" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-foreground mb-4">Connect Your Real Portfolio</h2>

        {/* Description */}
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Link your broker account to get personalized AI predictions based on YOUR actual holdings
        </p>

        {/* Supported Brokers */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#1a1f2e]/50 border border-accent-green/20 hover:border-accent-green/50 hover:shadow-lg hover:shadow-accent-green/20 transition-all cursor-pointer group grayscale hover:grayscale-0">
            <span className="text-xl font-bold text-muted-foreground group-hover:text-accent-green transition-colors">Z</span>
          </div>
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#1a1f2e]/50 border border-accent-green/20 hover:border-accent-green/50 hover:shadow-lg hover:shadow-accent-green/20 transition-all cursor-pointer group grayscale hover:grayscale-0">
            <span className="text-xl font-bold text-muted-foreground group-hover:text-accent-green transition-colors">G</span>
          </div>
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#1a1f2e]/50 border border-accent-green/20 hover:border-accent-green/50 hover:shadow-lg hover:shadow-accent-green/20 transition-all cursor-pointer group grayscale hover:grayscale-0">
            <span className="text-xl font-bold text-muted-foreground group-hover:text-accent-green transition-colors">U</span>
          </div>
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#1a1f2e]/50 border border-accent-green/20 hover:border-accent-green/50 hover:shadow-lg hover:shadow-accent-green/20 transition-all cursor-pointer group grayscale hover:grayscale-0">
            <span className="text-xl font-bold text-muted-foreground group-hover:text-accent-green transition-colors">A</span>
          </div>
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#1a1f2e]/50 border border-accent-green/20 hover:border-accent-green/50 hover:shadow-lg hover:shadow-accent-green/20 transition-all cursor-pointer group grayscale hover:grayscale-0">
            <span className="text-xl font-bold text-muted-foreground group-hover:text-accent-green transition-colors">I</span>
          </div>
        </div>

        {/* Connect Button */}
        <button className="px-8 py-4 bg-gradient-to-r from-accent-green to-[#4ade80] text-background font-bold rounded-xl hover:shadow-lg hover:shadow-accent-green/40 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 mx-auto mb-6 text-lg">
          <ShieldCheck className="w-6 h-6" />
          Connect Portfolio Securely
        </button>

        {/* Security Note */}
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          🔒 Bank-grade encryption • We never access withdrawal rights
        </p>
      </div>
    </div>
  );
}
