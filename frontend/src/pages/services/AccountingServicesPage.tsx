import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FaCalculator, FaArrowRight, FaCheckCircle, FaBook, FaFileInvoiceDollar, FaChartLine, FaMoneyCheckAlt, FaChartBar } from "react-icons/fa";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: FaBook,
    title: "Bookkeeping",
    desc: "Managing daily financial records, tracking every transaction, and maintaining accurate books so your business always has a clear financial picture.",
    img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=700&q=80",
    points: ["Daily transaction recording", "Bank & credit card reconciliation", "Accounts payable & receivable", "Monthly financial summaries"],
    animateFrom: "top",
  },
  {
    icon: FaFileInvoiceDollar,
    title: "Tax Preparation",
    desc: "Filing personal and business taxes professionally, ensuring full compliance with CRA requirements while maximizing your eligible deductions.",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=700&q=80",
    points: ["Personal T1 tax returns", "Corporate T2 tax returns", "T4 & T5 slip preparation", "CRA correspondence handling"],
    animateFrom: "right",
  },
  {
    icon: FaChartLine,
    title: "Tax Planning",
    desc: "Helping clients reduce tax legally through proactive, year-round strategic planning tailored to your financial situation.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
    points: ["Year-round tax strategy", "Income splitting opportunities", "Deduction optimization", "Future tax liability forecasting"],
    animateFrom: "left",
  },
  {
    icon: FaMoneyCheckAlt,
    title: "Payroll Services",
    desc: "Managing employee salaries, deductions, benefits, and full compliance with payroll regulations — so your team gets paid accurately and on time.",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80",
    points: ["Payroll processing & direct deposit", "CPP, EI & income tax deductions", "T4 preparation & filing", "ROE and CRA remittances"],
    animateFrom: "bottom",
  },
  {
    icon: FaChartBar,
    title: "Financial Reporting",
    desc: "Creating detailed reports for business performance, cash flow analysis, and informed decision-making at every level of your organization.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
    points: ["Income statements & balance sheets", "Cash flow statements", "Budget vs. actual analysis", "Custom management reports"],
    animateFrom: "right",
  },
];

const ServiceSection = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation();
  
  const getAnimationClass = (from: string) => {
    const baseClass = "transition-all duration-700 ease-out";
    if (!isVisible) {
      switch (from) {
        case "left": return `${baseClass} opacity-0 -translate-x-20`;
        case "right": return `${baseClass} opacity-0 translate-x-20`;
        case "top": return `${baseClass} opacity-0 -translate-y-20`;
        case "bottom": return `${baseClass} opacity-0 translate-y-20`;
        default: return `${baseClass} opacity-0`;
      }
    }
    return `${baseClass} opacity-100 translate-x-0 translate-y-0`;
  };

  return (
    <section ref={ref} className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className={`${index % 2 !== 0 ? "md:order-2" : ""} ${getAnimationClass(service.animateFrom)}`}>
            <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
              <service.icon className="h-5 w-5 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-foreground tracking-tight mb-4">{service.title}</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{service.desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.points.map((p) => (
                <div key={p} className="flex items-start gap-2.5">
                  <FaCheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`${index % 2 !== 0 ? "md:order-1" : ""} ${getAnimationClass(index % 2 === 0 ? "right" : "left")}`}>
            <div className="rounded-2xl shadow-xl overflow-hidden w-full h-[280px] md:h-[360px] bg-slate-100">
              <img src={service.img} alt={service.title} className="w-full h-full object-cover object-center" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AccountingServicesPage = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden min-h-[340px] flex items-center">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80" alt="Accounting Services" className="w-full h-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-[#0f2044]/85" />
      </div>
      <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
        <div className="inline-flex items-center gap-2 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
          <FaCalculator className="h-3.5 w-3.5" /> Services
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Accounting Services</h1>
        <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
          Precision in every entry — bookkeeping, tax, payroll, and financial reporting done right.
        </p>
      </div>
    </section>

    {/* Services Detail */}
    {services.map((s, i) => (
      <ServiceSection key={s.title} service={s} index={i} />
    ))}

    {/* CTA */}
    <section className="py-16 bg-[#0f2044] text-center">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Need accounting support?</h2>
        <p className="text-white/60 mb-8 max-w-lg mx-auto">Contact us today and let's keep your finances accurate and compliant.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/contact"><Button variant="hero" size="lg">Contact Us <FaArrowRight className="ml-2 h-3.5 w-3.5" /></Button></Link>
          <Link to="/request-quote"><Button variant="hero-outline" size="lg">Request a Quote</Button></Link>
        </div>
      </div>
    </section>
  </>
);

export default AccountingServicesPage;
