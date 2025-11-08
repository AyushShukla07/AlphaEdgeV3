import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

interface SignupFormProps {
  onSubmit?: (data: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    agreeToTerms: boolean;
  }) => void;
}

export function SignupForm({ onSubmit }: SignupFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full">
      {/* Full Name Field */}
      <div className="relative">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors duration-300" />
        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          className="w-full h-14 pl-12 pr-4 bg-secondary/50 border border-neon-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-green/50 focus:ring-2 focus:ring-neon-green/20 transition-all duration-300"
        />
      </div>

      {/* Email Field */}
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors duration-300" />
        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          className="w-full h-14 pl-12 pr-4 bg-secondary/50 border border-neon-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-green/50 focus:ring-2 focus:ring-neon-green/20 transition-all duration-300"
        />
      </div>

      {/* Password Field */}
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors duration-300" />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          className="w-full h-14 pl-12 pr-12 bg-secondary/50 border border-neon-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-green/50 focus:ring-2 focus:ring-neon-green/20 transition-all duration-300"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-neon-green transition-colors duration-300"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      {/* Confirm Password Field */}
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors duration-300" />
        <input
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          required
          className="w-full h-14 pl-12 pr-12 bg-secondary/50 border border-neon-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-green/50 focus:ring-2 focus:ring-neon-green/20 transition-all duration-300"
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-neon-green transition-colors duration-300"
        >
          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      {/* Terms & Conditions */}
      <label className="flex items-start gap-3 cursor-pointer group">
        <input
          type="checkbox"
          checked={formData.agreeToTerms}
          onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
          required
          className="w-4 h-4 rounded border border-neon-green/30 bg-secondary/50 checked:bg-neon-green cursor-pointer accent-neon-green mt-1 flex-shrink-0"
        />
        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
          I agree to AlphaEdge's{" "}
          <a href="#" className="text-neon-green hover:text-[#4ade80] transition-colors duration-300">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-neon-green hover:text-[#4ade80] transition-colors duration-300">
            Privacy Policy
          </a>
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full h-14 bg-gradient-to-r from-neon-green to-[#4ade80] text-background font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-neon-green/50 hover:scale-105 transition-all duration-300 group"
      >
        Create Account
        <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
      </button>
    </form>
  );
}
