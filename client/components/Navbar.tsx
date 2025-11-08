import { useState, useEffect, useRef } from "react";
import { Menu, X, Moon, Sun, Bell, ChevronDown, Home, User, Settings, CreditCard, LifeBuoy, LogOut } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const stored = localStorage.getItem("alphaedge-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = stored ? stored === "dark" : prefersDark;

    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDarkMode = () => {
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

  const handleLogout = async () => {
    await logout();
    setIsProfileOpen(false);
    navigate("/");
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsProfileOpen(false);
  };

  const isActivePath = (path: string) => location.pathname === path;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-bold bg-gradient-to-r from-accent-green to-accent-green/70 bg-clip-text text-transparent group-hover:drop-shadow-lg transition-all">
                AlphaEdge
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {!isAuthenticated ? (
                <>
                  {/* Unauthenticated State */}
                  <a
                    href="/login"
                    className="px-6 py-2 text-accent-green border border-accent-green/40 rounded-lg hover:bg-accent-green/10 transition-all duration-300 text-sm font-medium"
                  >
                    Login
                  </a>
                  <a
                    href="/signup"
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-accent-green to-[#4ade80] text-background font-semibold hover:shadow-lg hover:shadow-accent-green/40 transition-all duration-300 hover:scale-105 text-sm glow-button"
                  >
                    Sign Up
                  </a>
                </>
              ) : (
                <>
                  {/* Authenticated State */}
                  <button className="p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                    <Bell className="w-5 h-5" />
                  </button>

                  {/* Profile Avatar & Dropdown */}
                  <div className="relative" ref={profileDropdownRef}>
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-full hover:bg-secondary transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 border-2 border-blue-500 flex items-center justify-center text-blue-900 font-bold" style={{ boxShadow: "1px 1px 3px 0px rgba(0, 0, 0, 1)", fontSize: "16px" }}>
                        {user && getInitials(user.name)}
                      </div>
                      <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform" style={{ transform: isProfileOpen ? "rotate(180deg)" : "rotate(0deg)" }} />
                    </button>

                    {/* Profile Dropdown Menu */}
                    {isProfileOpen && (
                      <div className="absolute top-full right-0 mt-2 w-64 bg-background/90 backdrop-blur-xl border border-accent-green/25 rounded-2xl shadow-2xl shadow-accent-green/20 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                        {/* Header */}
                        <div className="p-4 border-b border-accent-green/10">
                          <p className="text-white font-bold text-lg">{user?.name}</p>
                          <p className="text-muted-foreground text-sm">{user?.email}</p>
                          <div className="mt-3 flex items-center gap-2">
                            <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-accent-green/20 to-[#4ade80]/20 text-accent-green border border-accent-green/30">
                              {user?.plan}
                            </span>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="p-2">
                          <button
                            onClick={() => handleNavClick("/dashboard")}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-sm ${
                              isActivePath("/dashboard")
                                ? "bg-accent-green/15 text-white font-semibold"
                                : "text-foreground hover:bg-secondary hover:text-accent-green"
                            }`}
                          >
                            <Home className="w-5 h-5" />
                            Dashboard
                          </button>
                          <button
                            onClick={() => handleNavClick("/profile")}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-sm ${
                              isActivePath("/profile")
                                ? "bg-accent-green/15 text-white font-semibold"
                                : "text-foreground hover:bg-secondary hover:text-accent-green"
                            }`}
                          >
                            <User className="w-5 h-5" />
                            My Profile
                          </button>
                          <button
                            onClick={() => handleNavClick("/settings")}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-sm ${
                              isActivePath("/settings")
                                ? "bg-accent-green/15 text-white font-semibold"
                                : "text-foreground hover:bg-secondary hover:text-accent-green"
                            }`}
                          >
                            <Settings className="w-5 h-5" />
                            Settings
                          </button>
                          <button
                            onClick={() => handleNavClick("/subscription")}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-sm ${
                              isActivePath("/subscription")
                                ? "bg-accent-green/15 text-white font-semibold"
                                : "text-foreground hover:bg-secondary hover:text-accent-green"
                            }`}
                          >
                            <CreditCard className="w-5 h-5" />
                            Subscription
                          </button>
                          <button
                            onClick={() => handleNavClick("/help")}
                            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-sm ${
                              isActivePath("/help")
                                ? "bg-accent-green/15 text-white font-semibold"
                                : "text-foreground hover:bg-secondary hover:text-accent-green"
                            }`}
                          >
                            <LifeBuoy className="w-5 h-5" />
                            Help Center
                          </button>

                          <div className="border-t border-accent-green/10 my-2" />

                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-500 hover:bg-red-500/10 transition-all duration-200 text-sm"
                          >
                            <LogOut className="w-5 h-5" />
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-secondary transition-colors"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-secondary transition-colors"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-secondary transition-colors"
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden pb-4 border-t border-border space-y-3">
              {!isAuthenticated ? (
                <>
                  <a
                    href="/login"
                    className="block px-4 py-2 text-accent-green border border-accent-green/40 rounded-lg hover:bg-accent-green/10 transition-all text-sm font-medium text-center"
                  >
                    Login
                  </a>
                  <a
                    href="/signup"
                    className="block px-4 py-2 rounded-lg bg-gradient-to-r from-accent-green to-[#4ade80] text-background font-semibold hover:shadow-lg transition-all text-sm text-center glow-button"
                  >
                    Sign Up
                  </a>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleNavClick("/dashboard")}
                    className="block w-full text-left px-4 py-2 text-foreground hover:text-accent-green transition-colors text-sm"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => handleNavClick("/profile")}
                    className="block w-full text-left px-4 py-2 text-foreground hover:text-accent-green transition-colors text-sm"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={() => handleNavClick("/settings")}
                    className="block w-full text-left px-4 py-2 text-foreground hover:text-accent-green transition-colors text-sm"
                  >
                    Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-500/10 transition-all text-sm"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
