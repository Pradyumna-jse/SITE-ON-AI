import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How does AI-based construction site monitoring work?",
      answer:
        "Our AI system uses computer vision and machine learning to analyze video feeds from construction sites in real-time. It detects safety violations, identifies hazards, tracks equipment, and monitors worker compliance with safety protocols. The system continuously learns and improves its accuracy over time.",
    },
    {
      question: "How easy and fast does monitoring work?",
      answer:
        "Setup takes less than 24 hours. Simply install our cameras at strategic locations, and our cloud-based system immediately begins monitoring. The AI starts providing insights within minutes, with full optimization achieved within the first week as it learns your site's specific patterns.",
    },
    {
      question: "What should I choose to ensure a safety monitoring solution and?",
      answer:
        "Consider coverage area, number of workers, types of hazards, integration with existing systems, real-time alert requirements, and reporting needs. Our team provides a free consultation to help you select the right package and camera configuration for your specific site requirements.",
    },
    {
      question: "Can I customize the safety services to fit my specific project needs?",
      answer:
        "Absolutely. Our system is fully customizable. You can define custom safety rules, set specific alert thresholds, choose notification recipients, customize dashboards, and integrate with your existing project management tools. We work with you to tailor the solution to your exact requirements.",
    },
    {
      question: "How you can manage construction site monitoring?",
      answer:
        "Access everything through our intuitive web dashboard. View live feeds, review incident reports, analyze safety trends, manage user permissions, and generate compliance reports. Our mobile app allows site managers to monitor and respond to alerts from anywhere, ensuring continuous oversight.",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions about our construction safety monitoring system
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background rounded-xl border shadow-sm px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-base">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
