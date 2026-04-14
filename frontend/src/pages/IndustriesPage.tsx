import { FaHome, FaBriefcase, FaBuilding, FaUsers, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const industries = [
  {
    id: "real-estate",
    icon: FaHome,
    title: "Real Estate",
    tagline: "Smart Financial & Legal Support for Property Professionals",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80",
    desc: "Whether you're buying, selling, or investing in property, Chada Accounting and Paralegal provides the financial clarity and legal documentation you need to close deals with confidence. We understand the complexities of real estate transactions and help you stay compliant at every step.",
    points: [
      "Property acquisition & disposition tax planning",
      "Rental income reporting and deductions",
      "Title and transaction document preparation",
      "Capital gains tax strategy for investors",
      "Legal compliance for property transfers",
      "Financial reporting for real estate portfolios",
    ],
  },
  {
    id: "small-business",
    icon: FaBriefcase,
    title: "Small Business",
    tagline: "From Launch to Growth — We've Got Your Back",
    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80",
    desc: "Starting and running a small business is challenging enough without worrying about taxes, payroll, and legal paperwork. Chada Accounting and Paralegal handles the financial and legal groundwork so you can focus on building your business and serving your customers.",
    points: [
      "Business incorporation and registration",
      "Bookkeeping and monthly financial statements",
      "GST/HST filing and compliance",
      "Payroll setup and management",
      "Business contract drafting and review",
      "Year-end tax preparation and planning",
    ],
  },
  {
    id: "corporates",
    icon: FaBuilding,
    title: "Corporates",
    tagline: "Enterprise-Level Accounting & Legal Compliance",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=80",
    desc: "Large organizations require precise financial reporting, rigorous compliance, and airtight legal documentation. Our corporate services are designed to meet the demands of complex business structures, multi-department operations, and regulatory environments.",
    points: [
      "Corporate tax strategy and filing",
      "Consolidated financial statement preparation",
      "Regulatory and CRA compliance management",
      "Shareholder agreement review and drafting",
      "Internal audit support and documentation",
      "Corporate restructuring legal assistance",
    ],
  },
  {
    id: "individuals",
    icon: FaUsers,
    title: "Individuals",
    tagline: "Personal Financial & Legal Guidance You Can Trust",
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80",
    desc: "From filing your personal taxes to navigating immigration paperwork, Chada Accounting and Paralegal makes complex financial and legal processes simple and stress-free. We treat every individual client with the same care and attention we give to our largest corporate accounts.",
    points: [
      "Personal income tax return preparation",
      "RRSP, TFSA, and investment tax planning",
      "Immigration document preparation and support",
      "Notarization and legal document assistance",
      "Debt management and financial planning advice",
      "First-time homebuyer tax credit guidance",
    ],
  },
];

const IndustriesPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[320px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&q=80"
            alt="Industries"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`h-px w-16 bg-accent mb-8 mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Industries We Serve</h1>
          <p className={`mt-6 text-lg text-white/70 leading-relaxed max-w-xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Specialized accounting and paralegal services tailored to the unique needs of each industry.
          </p>
        </div>
      </section>

      {/* Industry Sections */}
      {industries.map((industry, i) => (
        <section
          key={industry.id}
          id={industry.id}
          className={`py-24 scroll-mt-20 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
        >
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-14 items-center">

              {/* Content */}
              <div className={`${i % 2 !== 0 ? "md:order-2" : ""} animate-in fade-in slide-in-from-${i % 2 === 0 ? 'left' : 'right'} duration-700`}>
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-5">
                  <industry.icon className="h-3.5 w-3.5" />
                  {industry.title}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3">{industry.title}</h2>
                <p className="text-accent font-medium mb-5">{industry.tagline}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">{industry.desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {industry.points.map((point) => (
                    <div key={point} className="flex items-start gap-2.5">
                      <FaCheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{point}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <Button variant="hero" size="lg">
                    Get in Touch <FaArrowRight className="h-3.5 w-3.5 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Image */}
              <div className={`${i % 2 !== 0 ? "md:order-1" : ""} animate-in fade-in slide-in-from-${i % 2 === 0 ? 'right' : 'left'} duration-700`}>
                <div className="relative">
                  <img
                    src={industry.img}
                    alt={industry.title}
                    className="rounded-2xl shadow-2xl w-full h-[440px] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute -bottom-5 -right-5 bg-accent text-white rounded-xl px-5 py-4 shadow-lg hidden md:block">
                    <industry.icon className="h-6 w-6 mb-1" />
                    <div className="text-xs font-semibold">{industry.title}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 bg-[#0f2044] text-center">
        <div className="max-w-[1280px] mx-auto px-6 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Don't see your industry?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            We work with clients across many sectors. Contact us to discuss your specific needs.
          </p>
          <Link to="/contact">
            <Button variant="hero" size="lg">
              Contact Us <FaArrowRight className="h-3.5 w-3.5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default IndustriesPage;
