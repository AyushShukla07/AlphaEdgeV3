import { TrendingUp, Target, Bell, PieChart, Link as LinkIcon } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export function WelcomeBanner() {
  const { user } = useAuth();

  return (
    <div className="bg-background border-b border-accent-green/10 pb-12">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h1 className="text-5xl font-bold text-foreground mb-3">
              Welcome back, {user?.name.split(" ")[0]} 👋
            </h1>
            <p className="text-lg text-muted-foreground mb-3">
              Here's what's happening in your market today
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
              <span>Last updated: 2 minutes ago</span>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="flex items-center justify-end">
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-green to-[#4ade80] text-background font-semibold rounded-xl hover:shadow-lg hover:shadow-accent-green/40 hover:scale-105 transition-all duration-200 h-fit">
              <LinkIcon className="w-5 h-5" />
              Connect Your Portfolio
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Portfolio Value */}
          <div className="p-6 bg-[#1a1f2e]/50 border border-accent-green/15 rounded-2xl hover:shadow-lg hover:shadow-accent-green/10 hover:-translate-y-1 transition-all duration-200 group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Total Portfolio Value</span>
              <TrendingUp className="w-5 h-5 text-accent-green" />
            </div>
            <p className="text-3xl font-bold text-foreground mb-2">₹2,45,680</p>
            <div className="flex items-center gap-1">
              <span className="text-accent-green text-sm font-semibold">+₹12,450 (+5.3%)</span>
              <span className="text-muted-foreground text-xs">Last 30 days</span>
            </div>
          </div>

          {/* Predictions Accuracy */}
          <div className="p-6 bg-[#1a1f2e]/50 border border-accent-green/15 rounded-2xl hover:shadow-lg hover:shadow-accent-green/10 hover:-translate-y-1 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Predictions Accuracy</span>
              <Target className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-foreground mb-2">73.2%</p>
            <div className="text-muted-foreground text-xs">
              +2.1% from last month • Based on 47 predictions
            </div>
          </div>

          {/* Active Alerts */}
          <div className="p-6 bg-[#1a1f2e]/50 border border-accent-green/15 rounded-2xl hover:shadow-lg hover:shadow-accent-green/10 hover:-translate-y-1 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Active Alerts</span>
              <Bell className="w-5 h-5 text-yellow-400" />
            </div>
            <p className="text-3xl font-bold text-foreground mb-2">8</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-yellow-400 font-semibold">High priority: 3</span>
              <button className="text-accent-green hover:text-[#4ade80] transition-colors font-semibold">
                View All
              </button>
            </div>
          </div>

          {/* Sectors Tracked */}
          <div className="p-6 bg-[#1a1f2e]/50 border border-accent-green/15 rounded-2xl hover:shadow-lg hover:shadow-accent-green/10 hover:-translate-y-1 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-sm">Sectors Tracked</span>
              <PieChart className="w-5 h-5 text-purple-400" />
            </div>
            <p className="text-3xl font-bold text-foreground mb-2">15</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">3 sectors showing opportunities</span>
              <button className="text-accent-green hover:text-[#4ade80] transition-colors font-semibold">
                View Heatmap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
