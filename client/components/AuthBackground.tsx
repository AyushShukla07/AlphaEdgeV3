export function AuthBackground() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-background via-[#0f1419] to-[#1a1f2e] overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl animate-pulse" style={{ animation: "pulse 4s ease-in-out infinite" }} />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl animate-pulse" style={{ animation: "pulse 5s ease-in-out infinite 1s" }} />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl animate-pulse" style={{ animation: "pulse 4.5s ease-in-out infinite 0.5s" }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl animate-pulse" style={{ animation: "pulse 5.5s ease-in-out infinite 1.5s" }} />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(0deg,transparent_24%,rgba(111,255,155,0.05)_25%,rgba(111,255,155,0.05)_26%,transparent_27%,transparent_74%,rgba(111,255,155,0.05)_75%,rgba(111,255,155,0.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(111,255,155,0.05)_25%,rgba(111,255,155,0.05)_26%,transparent_27%,transparent_74%,rgba(111,255,155,0.05)_75%,rgba(111,255,155,0.05)_76%,transparent_77%,transparent)] bg-[50px_50px]" />

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1) translateX(0);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1) translateX(20px);
          }
        }
      `}</style>
    </div>
  );
}
