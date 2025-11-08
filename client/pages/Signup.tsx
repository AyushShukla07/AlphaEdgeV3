import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Github, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { AuthBackground } from "@/components/AuthBackground";
import { useAuth } from "@/contexts/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<"weak" | "medium" | "strong" | null>(null);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const checkPasswordStrength = (pwd: string) => {
    if (pwd.length < 8) return "weak";
    if (pwd.length < 12 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) return "medium";
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[!@#$%^&*]/.test(pwd)) return "strong";
    return "weak";
  };

  const handlePasswordChange = (pwd: string) => {
    setPassword(pwd);
    setPasswordStrength(checkPasswordStrength(pwd));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!agreeToTerms) {
      alert("Please agree to terms and conditions");
      return;
    }

    setIsLoading(true);
    try {
      await signup(name, email, password);
      navigate("/dashboard");
    } catch (error) {
      console.error("Signup failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStrengthColor = () => {
    switch (passwordStrength) {
      case "weak":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "strong":
        return "bg-accent-green";
      default:
        return "bg-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AuthBackground />
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8 pt-24">
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Card Container */}
          <div className="p-12 bg-background/85 backdrop-blur-xl rounded-3xl border border-accent-green/25 shadow-2xl shadow-accent-green/10">
            {/* Header */}
            <div className="mb-10">
              <h1 className="text-4xl font-bold text-foreground mb-3">Join 12,000+ Investors</h1>
              <p className="text-base text-muted-foreground">
                Create your account to start predicting market movements
              </p>
            </div>

            {/* Social Signup Buttons */}
            <div className="flex gap-4 mb-8">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1a1f2e]/60 border border-accent-green/20 rounded-xl hover:border-accent-green/40 hover:bg-[#1a1f2e]/80 transition-all duration-200">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="text-sm font-medium text-foreground hidden sm:inline">Google</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1a1f2e]/60 border border-accent-green/20 rounded-xl hover:border-accent-green/40 hover:bg-[#1a1f2e]/80 transition-all duration-200">
                <Github className="w-5 h-5" />
                <span className="text-sm font-medium text-foreground hidden sm:inline">GitHub</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gradient-to-r from-transparent via-accent-green/30 to-transparent opacity-30" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background/85 text-muted-foreground">Or continue with email</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-3 bg-[#1a1f2e]/50 border border-accent-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent-green/50 focus:shadow-lg focus:shadow-accent-green/20 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full pl-12 pr-4 py-3 bg-[#1a1f2e]/50 border border-accent-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent-green/50 focus:shadow-lg focus:shadow-accent-green/20 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full pl-12 pr-12 py-3 bg-[#1a1f2e]/50 border border-accent-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent-green/50 focus:shadow-lg focus:shadow-accent-green/20 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {/* Password Strength Indicator */}
                {password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      <div className={`h-1 flex-1 rounded-full ${passwordStrength === "weak" || passwordStrength === "medium" || passwordStrength === "strong" ? getStrengthColor() : "bg-muted-foreground"} opacity-40`} />
                      <div className={`h-1 flex-1 rounded-full ${passwordStrength === "medium" || passwordStrength === "strong" ? getStrengthColor() : "bg-muted-foreground"} opacity-40`} />
                      <div className={`h-1 flex-1 rounded-full ${passwordStrength === "strong" ? getStrengthColor() : "bg-muted-foreground"} opacity-40`} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Minimum 8 characters, 1 uppercase, 1 number
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full pl-12 pr-12 py-3 bg-[#1a1f2e]/50 border border-accent-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent-green/50 focus:shadow-lg focus:shadow-accent-green/20 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="w-4 h-4 mt-1 rounded border-accent-green/30 bg-[#1a1f2e]/50 cursor-pointer accent-accent-green flex-shrink-0"
                  required
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                  I agree to AlphaEdge's{" "}
                  <a href="/terms" className="text-accent-green hover:text-[#4ade80] font-semibold transition-colors">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-accent-green hover:text-[#4ade80] font-semibold transition-colors">
                    Privacy Policy
                  </a>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !agreeToTerms}
                className="w-full py-3 mt-8 bg-gradient-to-r from-accent-green to-[#4ade80] text-background font-bold rounded-xl hover:shadow-lg hover:shadow-accent-green/40 hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                <span>{isLoading ? "Creating account..." : "Create My Account"}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Footer Link */}
            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <a href="/login" className="text-accent-green hover:text-[#4ade80] font-semibold transition-colors">
                  Login
                </a>
              </p>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-accent-green/20 text-muted-foreground text-xs">
              <svg className="w-4 h-4 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>256-bit SSL encryption • Your data is secure</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
