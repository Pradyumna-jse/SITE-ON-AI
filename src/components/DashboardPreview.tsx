import { Button } from "@/components/ui/button";
import dashboardImage from "@/assets/dashboard-mockup.jpg";

const DashboardPreview = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">
            Real-time Monitoring
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Safer & Less
            <br />
            <span className="text-primary">Human Involvement</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Monitor multiple construction sites simultaneously with our intelligent dashboard.
            Get instant alerts and comprehensive analytics.
          </p>
          <Button className="mt-6">Learn More</Button>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={dashboardImage}
            alt="Construction site monitoring dashboard"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
