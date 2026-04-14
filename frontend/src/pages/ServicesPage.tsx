import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  FaBook, FaFileInvoiceDollar, FaChartLine, FaMoneyCheckAlt, FaChartBar,
  FaBalanceScale, FaBuilding, FaFileContract, FaGavel, FaCalculator
} from "react-icons/fa";
import { useEffect, useState } from "react";

const accountingServices = [
  {
    icon: FaBook,
    title: "Bookkeeping",
    desc: "Managing daily financial records, tracking transactions, and maintaining accurate books for your business.",
    img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&q=80",
  },
  {
    icon: FaFileInvoiceDollar,
    title: "Tax Preparation",
    desc: "Filing personal and business taxes professionally, ensuring full compliance and maximizing your deductions.",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80",
  },
  {
    icon: FaChartLine,
    title: "Tax Planning",
    desc: "Helping clients reduce tax legally through strategic planning and proactive financial decisions.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
  {
    icon: FaMoneyCheckAlt,
    title: "Payroll Services",
    desc: "Managing employee salaries, deductions, benefits, and full compliance with payroll regulations.",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
  },
  {
    icon: FaChartBar,
    title: "Financial Reporting",
    desc: "Creating detailed reports for business performance, cash flow analysis, and informed decision-making.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
];

const paralegalServices = [
  {
    icon: FaBuilding,
    title: "Business Registration",
    desc: "Helping set up companies — from incorporation to all required legal documentation to launch your business.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    icon: FaFileContract,
    title: "Contract Review",
    desc: "Checking legal agreements thoroughly to protect your interests and ensure all terms are fair and clear.",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
  },
  {
    icon: FaGavel,
    title: "Dispute Support",
    desc: "Helping in small legal matters, mediation support, and professional dispute resolution guidance.",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
  },
];

const ServicesPage = () => {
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
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80"
            alt="Services"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`h-px w-16 bg-accent mb-8 mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Our Services</h1>
          <p className={`mt-6 text-lg text-white/70 leading-relaxed max-w-xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Comprehensive accounting and paralegal solutions tailored to your needs.
          </p>
        </div>
      </section>

      {/* Accounting Services */}
      <section id="accounting" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="animate-in fade-in slide-in-from-bottom duration-700">
            <div className="flex items-center gap-3 mb-2">
              <FaCalculator className="h-5 w-5 text-accent" />
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Financial Services</p>
            </div>
            <h2 className="text-3xl font-bold text-foreground tracking-tight mb-4">Accounting Services</h2>
            <p className="text-muted-foreground mb-12 max-w-2xl">
              We provide a full range of accounting services to keep your finances organized, compliant, and optimized for growth.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {accountingServices.map((s, index) => (
              <div key={s.title} className={`rounded-xl border border-border bg-white overflow-hidden transition-all hover:border-accent hover:shadow-lg group animate-in fade-in slide-in-from-bottom duration-500 delay-${index * 100}`}>
                <div className="h-44 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="h-11 w-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <s.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paralegal Services */}
      <section id="paralegal" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="animate-in fade-in slide-in-from-bottom duration-700">
            <div className="flex items-center gap-3 mb-2">
              <FaBalanceScale className="h-5 w-5 text-accent" />
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Legal Services</p>
            </div>
            <h2 className="text-3xl font-bold text-foreground tracking-tight mb-4">Paralegal Services</h2>
            <p className="text-muted-foreground mb-12 max-w-2xl">
              Our paralegal team provides professional legal support to help you navigate business and personal legal matters with confidence.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {paralegalServices.map((s, index) => (
              <div key={s.title} className={`rounded-xl border border-border bg-white overflow-hidden transition-all hover:border-accent hover:shadow-lg group animate-in fade-in slide-in-from-bottom duration-500 delay-${index * 150}`}>
                <div className="h-44 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="h-11 w-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <s.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Need a specific service?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">Contact us today and we'll match you with the right solution for your needs.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact">
              <Button variant="hero" size="lg">Contact Us <ArrowRight className="h-4 w-4 ml-1" /></Button>
            </Link>
            <Link to="/request-quote">
              <Button variant="hero-outline" size="lg">Request a Quote</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
