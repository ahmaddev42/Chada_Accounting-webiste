import { Home, Briefcase, Building2, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const industries = [
  {
    id: "real-estate",
    icon: Home,
    title: "Real Estate",
    desc: "Support for property buyers, sellers, and investors. We help with tax planning, financial reporting, and legal documentation related to real estate transactions.",
    points: ["Property tax management", "Transaction documentation", "Investment financial planning", "Legal compliance for property deals"],
  },
  {
    id: "small-business",
    icon: Briefcase,
    title: "Small Business",
    desc: "Comprehensive accounting and legal support for startups and small companies. From bookkeeping to business registration, we help you build a strong foundation.",
    points: ["Startup accounting setup", "Tax filing & compliance", "Business registration", "Contract management"],
  },
  {
    id: "corporates",
    icon: Building2,
    title: "Corporates",
    desc: "Large company accounting, financial reporting, and legal compliance services. We ensure your corporate operations meet all regulatory requirements.",
    points: ["Financial auditing support", "Regulatory compliance", "Corporate tax strategy", "Legal documentation review"],
  },
  {
    id: "individuals",
    icon: Users,
    title: "Individuals",
    desc: "Personal tax filing, immigration support, and legal documentation services. We make navigating financial and legal matters simple for individuals.",
    points: ["Personal tax filing", "Immigration document support", "Legal documentation", "Financial planning advice"],
  },
];

const IndustriesPage = () => {
  return (
    <>
      <section className="py-20 bg-primary">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-px w-16 bg-accent mb-8" />
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">Industries We Serve</h1>
            <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed">
              Specialized accounting and paralegal services across key industries.
            </p>
          </div>
        </div>
      </section>

      {industries.map((industry, i) => (
        <section
          key={industry.id}
          id={industry.id}
          className={`py-20 scroll-mt-20 ${i % 2 === 0 ? "bg-surface" : "bg-surface-alt"}`}
        >
          <div className="container max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <industry.icon className="h-10 w-10 text-accent mb-4" />
                <h2 className="text-3xl font-bold text-foreground tracking-tight mb-4">{industry.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{industry.desc}</p>
                <Link to="/contact" className="inline-block mt-6">
                  <Button variant="hero" size="lg">
                    Get in Touch <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="rounded-lg border border-border bg-surface p-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-6">How We Help</h3>
                <ul className="space-y-4">
                  {industry.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default IndustriesPage;
