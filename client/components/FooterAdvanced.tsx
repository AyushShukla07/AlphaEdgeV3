import { Linkedin, Twitter, Github, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

export function FooterAdvanced() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("alphaedge-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("alphaedge-theme", "light");
    }
  };

  return (
    <footer className="bg-card border-t border-neon-green/20 relative">
      {/* Glow border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Product */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Features</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Pricing</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Demo</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">API</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">About</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Press</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Documentation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Community</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Status</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Privacy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Terms</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Cookies</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">Disclosure</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Follow</h4>
            <div className="flex gap-3 mb-6">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all hover:neon-glow">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all hover:neon-glow">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all hover:neon-glow">
                <Github className="w-5 h-5" />
              </a>
            </div>

            {/* Theme toggle */}
            <button onClick={toggleTheme} className="p-2 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all hover:neon-glow">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neon-green/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 AlphaEdge • <span className="text-neon-green">Built in India 🇮🇳</span></p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-neon-green transition-colors">Status</a>
            <a href="#" className="hover:text-neon-green transition-colors">Sitemap</a>
            <a href="#" className="hover:text-neon-green transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
