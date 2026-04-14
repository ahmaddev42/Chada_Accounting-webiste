import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FaBuilding, FaArrowRight, FaCheckCircle, FaChartBar, FaFileAlt, FaShieldAlt, FaBalanceScale } from "react-icons/fa";
import { useEffect, useState } from "react";

const services = [
  {
    icon: FaChartBar,
    title: "Corporate Tax Strategy",
    desc: "Comprehensive corporate tax planning and filing to minimize liability while maintaining full CRA compliance.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    icon: FaFileAlt,
    title: "Financial Statement Preparation",
    desc: "Consolidated financial statements, balance sheets, and income statements prepared to professional standards.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
  {
    icon: FaShieldAlt,
    title: "Regulatory Compliance",
    desc: "Ongoing compliance management to ensure your corporation meets all federal and provincial regulatory requirements.",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
  },
  {
    icon: FaBalanceScale,
    title: "Corporate Legal Documentation",
    desc: "Shareholder agreements, corporate resolutions, restructuring documents, and legal compliance reviews.",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
  },
];

const CorporatesPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[340px] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&q=80" alt="Corporates" className="w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`inline-flex items-center gap-2 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
            <FaBuilding className="h-3.5 w-3.5" /> Industries
          </div>
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Corporates</h1>
          <p className={`mt-5 text-lg text-white/70 max-w-xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Enterprise-level accounting and legal compliance for large organizations.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Enterprise Solutions</p>
              <h2 className="text-3xl font-bold text-foreground tracking-tight mb-5">Large Company Accounting & Compliance</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Large organizations require precise financial reporting, rigorous compliance, and airtight legal documentation. Our corporate services are designed to meet the demands of complex business structures and multi-department operations.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From consolidated financial statements to shareholder agreements, we provide the professional support your corporation needs to operate with confidence and stay ahead of regulatory requirements.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Corporate tax strategy and filing",
                  "Consolidated financial statement preparation",
                  "Regulatory and CRA compliance management",
                  "Shareholder agreement review and drafting",
                  "Internal audit support and documentation",
                  "Corporate restructuring legal assistance",
                ].map((p) => (
                  <div key={p} className="flex items-start gap-2.5">
                    <FaCheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-in fade-in slide-in-from-right duration-700">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" alt="Corporates" className="rounded-2xl shadow-2xl w-full h-[420px] object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom duration-700">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">What We Offer</p>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">Our Corporate Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, index) => (
              <div key={s.title} className={`rounded-xl border border-border bg-white overflow-hidden hover:shadow-lg hover:border-accent transition-all group animate-in fade-in slide-in-from-bottom duration-500 delay-${index * 100}`}>
                <div className="h-40 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                    <s.icon className="h-4 w-4 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0f2044] text-center">
        <div className="max-w-[1280px] mx-auto px-6 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Let's support your corporation</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">Get in touch to discuss your corporate accounting and legal compliance needs.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact"><Button variant="hero" size="lg">Contact Us <FaArrowRight className="ml-2 h-3.5 w-3.5" /></Button></Link>
            <Link to="/request-quote"><Button variant="hero-outline" size="lg">Request a Quote</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CorporatesPage;
