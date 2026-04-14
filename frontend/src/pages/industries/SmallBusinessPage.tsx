import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FaBriefcase, FaArrowRight, FaCheckCircle, FaBook, FaFileInvoiceDollar, FaMoneyCheckAlt, FaFileContract } from "react-icons/fa";
import { useEffect, useState } from "react";

const services = [
  {
    icon: FaBook,
    title: "Bookkeeping & Accounting",
    desc: "Monthly bookkeeping, bank reconciliation, and financial statements to keep your business finances organized and accurate.",
    img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&q=80",
  },
  {
    icon: FaFileInvoiceDollar,
    title: "GST/HST Filing & Compliance",
    desc: "Timely GST/HST registration, filing, and compliance management so you never miss a deadline or face penalties.",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80",
  },
  {
    icon: FaMoneyCheckAlt,
    title: "Payroll Management",
    desc: "Complete payroll processing, employee deductions, T4 preparation, and remittances to CRA handled for you.",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
  },
  {
    icon: FaFileContract,
    title: "Business Registration",
    desc: "Incorporation, business name registration, and all startup legal documentation to get your business off the ground.",
    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
  },
];

const SmallBusinessPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[340px] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&q=80" alt="Small Business" className="w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`inline-flex items-center gap-2 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
            <FaBriefcase className="h-3.5 w-3.5" /> Industries
          </div>
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Small Business</h1>
          <p className={`mt-5 text-lg text-white/70 max-w-xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            From launch to growth — accounting and legal support built for startups and small companies.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Built for Entrepreneurs</p>
              <h2 className="text-3xl font-bold text-foreground tracking-tight mb-5">Accounting & Legal Help for Startups</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Starting and running a small business is challenging enough without worrying about taxes, payroll, and legal paperwork. Chada Accounting and Paralegal handles the financial and legal groundwork so you can focus on building your business.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you're just launching or already growing, we provide the right support at every stage — from business registration to year-end tax filing.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Business incorporation and registration",
                  "Bookkeeping and monthly financial statements",
                  "GST/HST filing and compliance",
                  "Payroll setup and management",
                  "Business contract drafting and review",
                  "Year-end tax preparation and planning",
                ].map((p) => (
                  <div key={p} className="flex items-start gap-2.5">
                    <FaCheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-in fade-in slide-in-from-right duration-700">
              <img src="https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=800&q=80" alt="Small Business" className="rounded-2xl shadow-2xl w-full h-[420px] object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom duration-700">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">What We Offer</p>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">Our Small Business Services</h2>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to grow your business?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">Let us handle the numbers and legal side while you focus on what you do best.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact"><Button variant="hero" size="lg">Contact Us <FaArrowRight className="ml-2 h-3.5 w-3.5" /></Button></Link>
            <Link to="/request-quote"><Button variant="hero-outline" size="lg">Request a Quote</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default SmallBusinessPage;
