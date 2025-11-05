import { Database, Activity, GraduationCap, Shield } from "lucide-react";

const ProcessingInfo = () => {
  const features = [
    {
      icon: Database,
      title: "Data Collection",
      description:
        "Continuous monitoring with high-definition cameras and IoT sensors across construction sites.",
    },
    {
      icon: Activity,
      title: "Labeling",
      description:
        "Advanced machine learning algorithms classify and label safety events in real-time.",
    },
    {
      icon: GraduationCap,
      title: "Training",
      description:
        "AI models continuously learn from new data to improve detection accuracy and reduce false positives.",
    },
    {
      icon: Shield,
      title: "Auto Object Detection",
      description:
        "Automatic identification of safety hazards, equipment, and personnel for instant alerts.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What is Image Processing & Training?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border-b-4 border-primary"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessingInfo;
