import { CheckCircle2 } from "lucide-react";

export function TrustBar() {
  const achievements = [
    "Predicted Adani crash 18 hours early",
    "Caught crypto surge +22%",
    "Warned of banking sector dip -5.7%",
    "Detected pharma rally +12%",
    "Flagged IT correction -3.4%",
    "Predicted energy boom +8.6%",
  ];

  return (
    <section className="bg-secondary/30 border-y border-neon-green/20 py-6 overflow-hidden">
      <div className="relative">
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Scrolling content */}
        <div className="flex animate-scroll gap-8 whitespace-nowrap">
          {/* First set */}
          {achievements.map((achievement, idx) => (
            <div key={idx} className="flex items-center gap-3 text-neon-green font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>{achievement}</span>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {achievements.map((achievement, idx) => (
            <div key={`dup-${idx}`} className="flex items-center gap-3 text-neon-green font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>{achievement}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 60s linear infinite;
        }
      `}</style>
    </section>
  );
}
