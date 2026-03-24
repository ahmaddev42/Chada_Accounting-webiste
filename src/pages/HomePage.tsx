import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Scale, Building2, Users, Briefcase, Home as HomeIcon, Shield, Clock, Award, Star, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HomePage = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Modern office building" className="w-full h-full object-cover opacity-30" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        </div>
        <div className="container relative py-24 md:py-36">
          <div className="max-w-2xl">
            <div className="h-px w-16 bg-accent mb-8 line-draw" />
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight tracking-tight">
              Professional Accounting & Paralegal Services
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed max-w-lg">
              Precision in every entry. Clarity in every counsel. Trusted by businesses and individuals across industries.
            </p>
            <div className="flex gap-4 mt-10">
              <Link to="/contact">
                <Button variant="hero" size="xl">Get Started</Button>
              </Link>
              <Link to="/services">
                <Button variant="hero-outline" size="xl">Our Services</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className="py-20 bg-surface">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Who We Are</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              A Trusted Partner for Your Financial & Legal Needs
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Chada Accounting and Paralegal is a full-service firm providing expert accounting and paralegal solutions. We combine financial precision with legal expertise to help businesses and individuals achieve their goals with confidence.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 mt-8 text-accent font-medium text-sm hover:gap-3 transition-all">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-surface-alt">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4 text-center">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight text-center mb-12">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: "Accounting Services",
                desc: "From bookkeeping and tax preparation to payroll management and financial reporting — we keep your numbers accurate and compliant.",
                href: "/services#accounting",
              },
              {
                icon: Scale,
                title: "Paralegal Services",
                desc: "Business registration, contract review, and dispute support — professional legal assistance to protect your interests.",
                href: "/services#paralegal",
              },
            ].map((service) => (
              <Link
                key={service.title}
                to={service.href}
                className="group block rounded-lg border border-border bg-surface p-8 transition-all hover:border-accent hover:shadow-md"
              >
                <service.icon className="h-10 w-10 text-accent mb-5" />
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                <span className="inline-flex items-center gap-2 mt-5 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-surface">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4 text-center">Industries</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight text-center mb-12">
            Who We Serve
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: HomeIcon, label: "Real Estate", href: "/industries#real-estate" },
              { icon: Briefcase, label: "Small Business", href: "/industries#small-business" },
              { icon: Building2, label: "Corporates", href: "/industries#corporates" },
              { icon: Users, label: "Individuals", href: "/industries#individuals" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="group flex flex-col items-center rounded-lg border border-border bg-surface p-6 text-center transition-all hover:border-accent hover:shadow-md"
              >
                <item.icon className="h-8 w-8 text-accent mb-3" />
                <span className="text-sm font-semibold text-foreground">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-surface-alt">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4 text-center">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight text-center mb-12">
            Built on Trust & Expertise
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Award, title: "Experienced Professionals", desc: "Years of industry expertise across accounting and legal fields." },
              { icon: Shield, title: "Reliable Service", desc: "Consistent, dependable solutions tailored to your needs." },
              { icon: Clock, title: "Fast Response", desc: "Timely communication and quick turnaround on all matters." },
              { icon: Star, title: "Trusted by Clients", desc: "A growing base of satisfied clients across all industries." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10">
                  <item.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground tracking-tight">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-primary-foreground/70 text-lg max-w-lg mx-auto">
            Contact us today for a free consultation or request a personalized quote.
          </p>
          <div className="flex justify-center gap-4 mt-10">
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
