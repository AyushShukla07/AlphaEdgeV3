import { Linkedin, Twitter, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-neon-green/30 bg-card pt-16 pb-8 animate-fade-in-up">
      {/* Glow border effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Tagline */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-neon-green to-neon-green/70 bg-clip-text text-transparent mb-2 glow-text">
              AlphaEdge
            </h3>
            <p className="text-neon-green/90 font-semibold text-sm">
              Predict. Prepare. Prosper.
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              AI-powered financial intelligence for the modern investor.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-neon-green transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-neon-green transition-colors"
                >
                  Demo
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-neon-green transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-neon-green transition-colors"
                >
                  Terms
                </a>
              </li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all duration-300 hover:neon-glow"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all duration-300 hover:neon-glow"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-neon-green/20 text-foreground hover:text-neon-green transition-all duration-300 hover:neon-glow"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-neon-green/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 AlphaEdge. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neon-green transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-neon-green transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
