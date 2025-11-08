import { Plus, Bell, FileText, Brain } from "lucide-react";

const actions = [
  {
    icon: Plus,
    title: "Add to Portfolio",
    description: "Track new stocks",
    button: "Add Now",
    color: "text-accent-green",
  },
  {
    icon: Bell,
    title: "Create Alert",
    description: "Get notified on price/news",
    button: "Configure",
    color: "text-blue-400",
  },
  {
    icon: FileText,
    title: "Monthly Report",
    description: "Download performance PDF",
    button: "Generate",
    color: "text-yellow-400",
  },
  {
    icon: Brain,
    title: "Ask AI Advisor",
    description: "Get personalized guidance",
    button: "Start Chat",
    color: "text-purple-400",
  },
];

export function QuickActions() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 border-t border-accent-green/10">
      {/* Header */}
      <h2 className="text-3xl font-bold text-foreground mb-10">Quick Actions</h2>

      {/* Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <div
              key={idx}
              className="p-7 bg-[#1a1f2e]/60 border border-accent-green/15 rounded-2xl hover:shadow-lg hover:shadow-accent-green/10 hover:-translate-y-1 hover:scale-103 transition-all duration-200 group flex flex-col items-center text-center cursor-pointer"
            >
              {/* Icon */}
              <div className="mb-4 p-3 rounded-full bg-[#0d1117] border border-accent-green/20 group-hover:border-accent-green/50 group-hover:shadow-lg group-hover:shadow-accent-green/20 transition-all">
                <Icon className={`w-6 h-6 ${action.color}`} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-foreground mb-2">{action.title}</h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-5">{action.description}</p>

              {/* Button */}
              <button className="mt-auto px-4 py-2 rounded-lg bg-gradient-to-r from-accent-green/20 to-[#4ade80]/20 border border-accent-green/30 text-accent-green hover:border-accent-green/60 hover:bg-gradient-to-r hover:from-accent-green/30 hover:to-[#4ade80]/30 transition-all font-semibold text-sm">
                {action.button}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
