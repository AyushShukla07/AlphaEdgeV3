import { TrendingUp } from "lucide-react";

export function AuthLogo() {
  return (
    <div className="fixed top-6 left-6 z-20 flex items-center gap-3 group">
      {/* Icon with gradient and glow */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-green to-[#4ade80] rounded-lg blur-lg opacity-50 group-hover:opacity-100 transition-opacity" />
        <div className="relative bg-gradient-to-r from-neon-green to-[#4ade80] p-2 rounded-lg">
          <TrendingUp className="w-6 h-6 text-background" />
        </div>
      </div>

      {/* Text */}
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-bold text-foreground">Alpha</span>
        <span className="text-xl font-bold text-neon-green">Edge</span>
      </div>
    </div>
  );
}
