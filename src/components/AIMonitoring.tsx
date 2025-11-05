import { Play } from "lucide-react";
import siteMonitoringImage from "@/assets/site-monitoring.jpg";

const AIMonitoring = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">AI-based</span> Safety Monitoring
          </h2>
          <p className="text-muted-foreground text-lg">
            Leverage artificial intelligence to detect safety violations, monitor equipment,
            and ensure compliance in real-time across all your construction sites.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
          <img
            src={siteMonitoringImage}
            alt="AI-powered construction site monitoring"
            className="w-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
              <Play className="h-8 w-8 text-primary-foreground ml-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIMonitoring;
