import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

interface LoginFormProps {
  onSubmit?: (data: { email: string; password: string; rememberMe: boolean }) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ email, password, rememberMe });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full">
      {/* Email Field */}
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors duration-300 group-focus-within:text-neon-green" />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full h-14 pl-12 pr-4 bg-secondary/50 border border-neon-green/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-neon-green/50 focus:ring-2 focus:ring-neon-green/20 transition-all duration-300"
        />
      </div>

      {/* Password Field */}
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors duration-300 group-focus-within:text-neon-green" />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border border-neon-green/30 bg-secondary/50 checked:bg-neon-green cursor-pointer accent-neon-green"
          />
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            Remember me
          </span>
        </label>
        <a href="#" className="text-sm text-neon-green hover:text-[#4ade80] transition-colors duration-300">
          Forgot Password?
        </a>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full h-14 bg-gradient-to-r from-neon-green to-[#4ade80] text-background font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-neon-green/50 hover:scale-105 transition-all duration-300 group"
      >
        Sign In
        <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
      </button>
    </form>
  );
}
