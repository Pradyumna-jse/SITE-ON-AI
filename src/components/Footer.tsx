const Footer = () => {
  const footerSections = [
    {
      title: "Products",
      links: [
        "Construction Monitoring",
        "AI Safety Detection",
        "Equipment Tracking",
        "Compliance Reporting",
        "Mobile App",
        "Camera Solutions",
      ],
    },
    {
      title: "Quick Links",
      links: ["About Us", "Blog", "Careers", "Contact", "Support", "FAQ"],
    },
    {
      title: "We Accept",
      links: ["Enterprise Plans", "Custom Solutions", "API Access"],
    },
  ];

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-background">BUILD</span>
              <span className="text-primary">SAFE</span>
            </div>
            <p className="text-background/70 mb-4">
              Advanced AI-powered safety monitoring for modern construction sites. Protecting
              workforces through intelligent surveillance.
            </p>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-background/70 hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/70 text-sm">
            © 2024 BuildSafe Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-background/70 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/70 hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
