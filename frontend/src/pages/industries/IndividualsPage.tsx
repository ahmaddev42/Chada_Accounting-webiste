import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FaUsers, FaArrowRight, FaCheckCircle, FaFileInvoiceDollar, FaPassport, FaFileAlt, FaPiggyBank } from "react-icons/fa";
import { useEffect, useState } from "react";

const services = [
  {
    icon: FaFileInvoiceDollar,
    title: "Personal Tax Filing",
    desc: "Accurate and timely personal income tax return preparation, maximizing your refund and ensuring full CRA compliance.",
    img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&q=80",
  },
  {
    icon: FaPiggyBank,
    title: "RRSP & Investment Tax Planning",
    desc: "Strategic advice on RRSP, TFSA, and investment accounts to reduce your tax burden and grow your wealth.",
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80",
  },
  {
    icon: FaPassport,
    title: "Immigration Document Support",
    desc: "Assistance with immigration-related financial documentation, sponsorship letters, and proof of income requirements.",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
  },
  {
    icon: FaFileAlt,
    title: "Legal Document Assistance",
    desc: "Notarization, statutory declarations, affidavits, and other personal legal documentation prepared professionally.",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
  },
];

const IndividualsPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[340px] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1920&q=80" alt="Individuals" className="w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`inline-flex items-center gap-2 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
            <FaUsers className="h-3.5 w-3.5" /> Industries
          </div>
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Individuals</h1>
          <p className={`mt-5 text-lg text-white/70 max-w-xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Personal financial and legal guidance — simple, clear, and stress-free.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">For Every Individual</p>
              <h2 className="text-3xl font-bold text-foreground tracking-tight mb-5">Personal Tax, Immigration & Legal Support</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                From filing your personal taxes to navigating immigration paperwork, Chada Accounting and Paralegal makes complex financial and legal processes simple and stress-free. We treat every individual client with the same care and attention we give to our largest corporate accounts.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you're a student, a new immigrant, a salaried employee, or a retiree — we have the expertise to help you navigate your financial and legal obligations with confidence.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Personal income tax return preparation",
                  "RRSP, TFSA, and investment tax planning",
                  "Immigration document preparation and support",
                  "Notarization and legal document assistance",
                  "Debt management and financial planning advice",
                  "First-time homebuyer tax credit guidance",
                ].map((p) => (
                  <div key={p} className="flex items-start gap-2.5">
                    <FaCheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-in fade-in slide-in-from-right duration-700">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80" alt="Individuals" className="rounded-2xl shadow-2xl w-full h-[420px] object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom duration-700">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">What We Offer</p>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">Our Individual Services</h2>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">We're here to help you</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">Get in touch today for personal tax, immigration, or legal document support.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact"><Button variant="hero" size="lg">Contact Us <FaArrowRight className="ml-2 h-3.5 w-3.5" /></Button></Link>
            <Link to="/request-quote"><Button variant="hero-outline" size="lg">Request a Quote</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default IndividualsPage;
