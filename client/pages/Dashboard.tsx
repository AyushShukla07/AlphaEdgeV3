import { Navbar } from "@/components/Navbar";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { PortfolioConnection } from "@/components/dashboard/PortfolioConnection";
import { PortfolioVisualization } from "@/components/dashboard/PortfolioVisualization";
import { NewsFeed } from "@/components/dashboard/NewsFeed";
import { SectorAnalyzer } from "@/components/dashboard/SectorAnalyzer";
import { PredictionsPanel } from "@/components/dashboard/PredictionsPanel";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { DashboardFooterCTA } from "@/components/dashboard/DashboardFooterCTA";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent-green/20 border-t-accent-green rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Main Content */}
      <div className="pt-16">
        <WelcomeBanner />
        <PortfolioConnection />
        <PortfolioVisualization />
        <NewsFeed />
        <SectorAnalyzer />
        <PredictionsPanel />
        <QuickActions />
        <DashboardFooterCTA />
      </div>
    </div>
  );
}
