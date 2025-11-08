import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function About() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-8">About AlphaEdge</h1>
          <p className="text-lg text-foreground/70 mb-6">
            AlphaEdge is revolutionizing how investors, traders, and institutions
            approach financial markets through cutting-edge AI and predictive analytics.
          </p>
          <p className="text-lg text-foreground/70 mb-6">
            Our mission is to democratize advanced market intelligence, giving every
            investor access to institutional-grade predictive insights and real-time
            sentiment analysis.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
