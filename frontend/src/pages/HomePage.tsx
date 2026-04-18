import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  FaCalculator, FaBalanceScale, FaHome, FaBriefcase, FaBuilding, FaUsers,
  FaMedal, FaShieldAlt, FaClock, FaStar, FaNewspaper, FaLightbulb, FaChartLine
} from "react-icons/fa";
import { useEffect, useState } from "react";

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden min-h-[620px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="Modern office building"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f2044]/90 via-[#0f2044]/80 to-[#0f2044]/70" />
        </div>
        <div className="relative w-full max-w-[1280px] mx-auto px-6 py-16 md:py-24 text-center">
          <div className={`h-px w-16 bg-accent mb-8 mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          <h1 className={`text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight max-w-3xl mx-auto transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Professional Accounting & Paralegal Services
          </h1>
          <p className={`mt-6 text-lg text-white/70 leading-relaxed max-w-xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Precision in every entry. Clarity in every counsel. Trusted by businesses and individuals across industries.
          </p>
          <div className={`flex flex-row flex-nowrap justify-center gap-3 mt-10 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Link to="/contact" className="inline-flex shrink-0">
              <Button variant="hero" className="h-11 px-5 text-sm md:h-14 md:px-10 md:text-base whitespace-nowrap">Get Started</Button>
            </Link>
            <Link to="/services" className="inline-flex shrink-0">
              <Button variant="hero-outline" className="h-11 px-5 text-sm md:h-14 md:px-10 md:text-base whitespace-nowrap">Our Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── About Overview ── */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-6">
                A Trusted Partner for Your Financial & Legal Needs
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                Chada Accounting and Paralegal is a full-service firm providing expert accounting and paralegal solutions. We combine financial precision with legal expertise to help businesses and individuals achieve their goals with confidence.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our team of experienced professionals is committed to delivering accurate, reliable, and timely solutions that help our clients succeed.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                With over a decade of experience, we've built a reputation for excellence in both accounting and paralegal services, serving clients across diverse industries with dedication and expertise.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all">
                Learn more about us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right duration-700">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
                alt="Accounting professionals at work"
                className="rounded-xl shadow-xl w-full h-[420px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent text-white rounded-xl p-5 shadow-lg animate-in fade-in zoom-in duration-700 delay-300">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-sm opacity-90 mt-1">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services Overview ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 animate-in fade-in slide-in-from-bottom duration-1000">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">What We Offer</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              From comprehensive bookkeeping to expert legal documentation, we provide end-to-end accounting and paralegal services designed to support your success at every stage.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: FaCalculator,
                title: "Accounting Services",
                desc: "From bookkeeping and tax preparation to payroll management and financial reporting — we keep your numbers accurate and compliant. Our comprehensive accounting solutions ensure your financial records are always organized and up-to-date.",
                href: "/services/accounting",
                img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&fit=crop&crop=center",
              },
              {
                icon: FaBalanceScale,
                title: "Paralegal Services",
                desc: "Business registration, contract review, and dispute support — professional legal assistance to protect your interests. We handle all your legal documentation needs with precision and attention to detail.",
                href: "/services/paralegal",
                img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80&fit=crop&crop=center",
              },
            ].map((service, index) => (
              <Link
                key={service.title}
                to={service.href}
                className={`group block rounded-xl border border-border bg-white overflow-hidden transition-all hover:shadow-lg hover:border-accent animate-in fade-in slide-in-from-bottom duration-1000 delay-${index * 300}`}
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-8">
                  <service.icon className="h-8 w-8 text-accent mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                  <span className="inline-flex items-center gap-2 mt-5 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 animate-in fade-in slide-in-from-bottom duration-1000">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Industries</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">Who We Serve</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              We provide specialized accounting and paralegal services tailored to the unique needs of diverse industries, helping businesses and individuals achieve their financial and legal goals with confidence.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: FaHome,
                label: "Real Estate",
                href: "/industries/real-estate",
                img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80&fit=crop&crop=center",
                desc: "Comprehensive financial and legal support for property buyers, sellers, investors, and real estate professionals.",
              },
              {
                icon: FaBriefcase,
                label: "Small Business",
                href: "/industries/small-business",
                img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&fit=crop&crop=center",
                desc: "Complete accounting and legal services for startups and growing companies at every stage of development.",
              },
              {
                icon: FaBuilding,
                label: "Corporates",
                href: "/industries/corporates",
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80&fit=crop&crop=center",
                desc: "Enterprise-level accounting, compliance management, and legal documentation for large organizations.",
              },
              {
                icon: FaUsers,
                label: "Individuals",
                href: "/industries/individuals",
                img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80&fit=crop&crop=center",
                desc: "Personal tax preparation, immigration support, and legal document assistance for individuals and families.",
              },
            ].map((item, index) => (
              <Link
                key={item.label}
                to={item.href}
                className={`group block rounded-xl border border-border overflow-hidden transition-all hover:shadow-lg hover:border-accent animate-in fade-in slide-in-from-bottom duration-1000 delay-${index * 200}`}
              >
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img src={item.img} alt={item.label} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6 bg-white">
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="font-semibold text-foreground text-lg">{item.label}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 animate-in fade-in slide-in-from-bottom duration-1000">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">Built on Trust & Expertise</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Our commitment to excellence, integrity, and client satisfaction sets us apart. We combine years of professional experience with personalized service to deliver results you can trust.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FaMedal,
                title: "Experienced Professionals",
                desc: "Our team brings years of industry expertise across accounting and legal fields, ensuring you receive knowledgeable guidance and accurate solutions for every financial and legal challenge.",
                img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80&fit=crop&crop=center",
              },
              {
                icon: FaShieldAlt,
                title: "Reliable Service",
                desc: "We deliver consistent, dependable solutions tailored to your unique needs. Our proven track record demonstrates our commitment to maintaining the highest standards of service quality.",
                img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80&fit=crop&crop=center",
              },
              {
                icon: FaClock,
                title: "Fast Response",
                desc: "Time matters in business. We prioritize timely communication and quick turnaround on all matters, ensuring you never miss important deadlines or opportunities.",
                img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=80&fit=crop&crop=center",
              },
              {
                icon: FaStar,
                title: "Trusted by Clients",
                desc: "Our growing base of satisfied clients across all industries speaks to our dedication to excellence. We build long-term relationships based on trust, transparency, and exceptional results.",
                img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&q=80&fit=crop&crop=center",
              },
            ].map((item, index) => (
              <div key={item.title} className={`rounded-xl border border-border bg-white overflow-hidden hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom duration-1000 delay-${index * 200}`}>
                <div className="h-40 overflow-hidden bg-slate-100">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="p-6 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Insights ── */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 animate-in fade-in slide-in-from-bottom duration-1000">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Insights</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">Latest Articles & Updates</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Stay informed with expert insights, practical tips, and the latest updates on accounting, tax planning, and legal compliance to help you make better business decisions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FaNewspaper,
                title: "Tax Planning Tips for Small Businesses",
                desc: "Learn how to legally reduce your tax burden and keep more of your hard-earned revenue this fiscal year. Discover strategic deductions, credits, and planning techniques that can significantly impact your bottom line.",
                img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&q=80&fit=crop&crop=center",
                date: "March 2026",
              },
              {
                icon: FaLightbulb,
                title: "Why Every Startup Needs a Paralegal",
                desc: "From business registration to contract review, discover how paralegal services protect your new venture. Learn about essential legal documentation and compliance requirements that every startup should address from day one.",
                img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80&fit=crop&crop=center",
                date: "February 2026",
              },
              {
                icon: FaChartLine,
                title: "Financial Reporting Best Practices",
                desc: "Accurate financial reports are the backbone of smart business decisions. Here's what you need to know about maintaining proper records, generating meaningful reports, and using financial data to drive growth.",
                img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&fit=crop&crop=center",
                date: "January 2026",
              },
            ].map((article, index) => (
              <div key={article.title} className={`rounded-xl border border-border bg-white overflow-hidden hover:shadow-md transition-shadow group animate-in fade-in slide-in-from-bottom duration-1000 delay-${index * 250}`}>
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img src={article.img} alt={article.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <p className="text-xs text-muted-foreground mb-3">{article.date}</p>
                  <h3 className="font-semibold text-foreground mb-2 leading-snug text-lg">{article.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{article.desc}</p>
                  <span className="inline-flex items-center gap-1 mt-4 text-accent text-sm font-medium group-hover:gap-2 transition-all">
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80"
            alt="Team meeting"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#0f2044]/90" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight animate-in fade-in slide-in-from-bottom duration-700">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-white/70 text-lg max-w-lg mx-auto animate-in fade-in slide-in-from-bottom duration-700 delay-200">
            Contact us today for a free consultation or request a personalized quote.
          </p>
          <div className="flex justify-center flex-wrap gap-4 mt-10 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
            <Link to="/contact">
              <Button variant="hero" size="xl">Contact Us</Button>
            </Link>
            <Link to="/request-quote">
              <Button variant="hero-outline" size="xl">Request a Quote</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
