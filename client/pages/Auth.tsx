import { useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { AuthLogo } from "@/components/AuthLogo";
import { LoginForm } from "@/components/LoginForm";
import { SignupForm } from "@/components/SignupForm";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { Lock } from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const handleLoginSubmit = (data: { email: string; password: string; rememberMe: boolean }) => {
    console.log("Login:", data);
  };

  const handleSignupSubmit = (data: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    agreeToTerms: boolean;
  }) => {
    console.log("Signup:", data);
  };

  return (
    <AuthLayout>
      <AuthLogo />

      {/* Main Auth Card */}
      <div className="w-full max-w-md">
        <div className="p-10 bg-background/80 backdrop-blur-xl rounded-3xl border border-neon-green/20 shadow-2xl shadow-neon-green/10 transition-all duration-300">
          {/* Toggle Switch */}
          <div className="flex gap-2 p-1.5 rounded-2xl bg-secondary/50 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl font-semibold text-center transition-all duration-300 ${
                isLogin
                  ? "bg-gradient-to-r from-neon-green to-[#4ade80] text-background shadow-lg shadow-neon-green/40"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl font-semibold text-center transition-all duration-300 ${
                !isLogin
                  ? "bg-gradient-to-r from-neon-green to-[#4ade80] text-background shadow-lg shadow-neon-green/40"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-base text-muted-foreground">
              {isLogin
                ? "Sign in to access your market intelligence"
                : "Join 12,000+ investors using AI predictions"}
            </p>
          </div>

          {/* Forms */}
          <div className="relative overflow-hidden">
            <div
              className="transition-all duration-400"
              style={{
                transform: isLogin ? "translateX(0)" : "translateX(-100%)",
              }}
            >
              <LoginForm onSubmit={handleLoginSubmit} />
            </div>
            <div
              className="absolute inset-0 transition-all duration-400"
              style={{
                transform: isLogin ? "translateX(100%)" : "translateX(0)",
              }}
            >
              <SignupForm onSubmit={handleSignupSubmit} />
            </div>
          </div>

          {/* Social Auth */}
          <SocialAuthButtons />

          {/* Toggle Prompt */}
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-neon-green hover:text-[#4ade80] font-semibold transition-colors duration-300"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>

          {/* Trust Badge */}
          <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-neon-green/20 text-muted-foreground text-sm">
            <Lock className="w-4 h-4 text-neon-green" />
            <span>256-bit encryption • Your data is secure</span>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
