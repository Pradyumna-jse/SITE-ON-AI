import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Ensure <span className="text-primary">Safety</span> on Your
              <br />
              Construction Sites
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Real-time monitoring and advanced AI-powered safety management for modern
              construction projects. Protect your workforce with intelligent surveillance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-base" onClick={() => window.location.href = "/auth"}>
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="text-base" onClick={() => window.location.href = "/dashboard"}>
                <Play className="mr-2 h-5 w-5" />
                View Dashboard
              </Button>
            </div>
          </div>

          <div className="relative animate-slide-in-right">
            <div className="relative">
              <img
                src={heroImage}
                alt="Construction site safety monitoring"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
