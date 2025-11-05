import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import workerImage from "@/assets/worker-ai-monitoring.jpg";
import activeSitesImage from "@/assets/active-sites.jpg";
import dashboardImage from "@/assets/dashboard-mockup.jpg";

const TopFeatures = () => {
  const features = [
    {
      title: "AI-based Safety Monitoring",
      stat: "2.1k+",
      statLabel: "Active Sites",
      image: workerImage,
      bgColor: "bg-accent",
    },
    {
      title: "Multi-Camera Tracking",
      description: "Monitor multiple angles simultaneously",
      image: null,
      bgColor: "bg-muted",
    },
    {
      title: "Real-time Monitoring",
      description: "Instant alerts and notifications",
      image: dashboardImage,
      bgColor: "bg-background",
    },
    {
      title: "Active Sites",
      stat: "2.1k+",
      image: activeSitesImage,
      bgColor: "bg-secondary",
    },
    {
      title: "Having any doubt?",
      description: "We're here to help you 24/7",
      image: null,
      bgColor: "bg-muted",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Top Features</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`${feature.bgColor} p-6 rounded-2xl border-0 overflow-hidden relative group cursor-pointer hover:shadow-xl transition-all duration-300 ${
                index === 2 ? "lg:col-span-2" : ""
              }`}
            >
              {feature.image ? (
                <div className="relative h-64 rounded-xl overflow-hidden mb-4">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="h-32"></div>
              )}
              
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              
              {feature.stat && (
                <div className="text-3xl font-bold text-primary mb-1">{feature.stat}</div>
              )}
              
              {feature.statLabel && (
                <p className="text-muted-foreground mb-4">{feature.statLabel}</p>
              )}
              
              {feature.description && (
                <p className="text-muted-foreground mb-4">{feature.description}</p>
              )}
              
              <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopFeatures;
