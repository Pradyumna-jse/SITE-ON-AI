import { Shield, Bell, Award } from "lucide-react";

const TrustSection = () => {
  const trustPoints = [
    {
      icon: Shield,
      title: "ISO Certification",
      description:
        "We adhere to international safety standards and maintain ISO 9001:2015 certification for quality management.",
    },
    {
      icon: Bell,
      title: "On-site Alert System",
      description:
        "Instant notifications delivered to site managers and safety officers for immediate response to potential hazards.",
    },
    {
      icon: Award,
      title: "Competitive Rates",
      description:
        "Industry-leading pricing with flexible plans that scale with your project needs and budget requirements.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">
            Why Choose Us?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Your Trustworthy
            <br />
            Construction Safety Partner
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trustPoints.map((point, index) => (
            <div key={index} className="bg-background rounded-2xl p-8 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <point.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
