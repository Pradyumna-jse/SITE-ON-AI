import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import testimonialImage from "@/assets/testimonial-1.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Cameron Green",
      role: "Construction Manager",
      company: "BuildTech Solutions",
      image: testimonialImage,
      content:
        "SiteOn has transformed how we approach safety on our construction sites. The AI detection is incredibly accurate and the real-time alerts have prevented several potential incidents. The ROI has been outstanding – we've reduced incidents by 85% in just six months.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wide">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            What Our Client Say About Us
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 md:p-12 shadow-lg border-0">
              <div className="flex flex-col items-center text-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-24 h-24 rounded-full object-cover mb-6 ring-4 ring-primary/10"
                />
                
                <h3 className="text-2xl font-bold mb-2">{testimonial.name}</h3>
                <p className="text-muted-foreground mb-6">
                  {testimonial.role} • {testimonial.company}
                </p>

                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  "{testimonial.content}"
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
