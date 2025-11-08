import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-[#0f1419] to-[#1a1f2e]" />

      {/* Animated glow orbs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-neon-green rounded-full opacity-5 blur-3xl animate-pulse" style={{ animationDuration: "5s" }} />
      <div className="absolute top-1/3 right-20 w-96 h-96 bg-neon-green rounded-full opacity-5 blur-3xl animate-pulse" style={{ animationDuration: "7s", animationDelay: "1s" }} />
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-neon-green rounded-full opacity-5 blur-3xl animate-pulse" style={{ animationDuration: "6s", animationDelay: "2s" }} />
      <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-neon-green rounded-full opacity-5 blur-3xl animate-pulse" style={{ animationDuration: "8s", animationDelay: "3s" }} />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgb(111, 255, 155)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        {children}
      </div>
    </div>
  );
}
