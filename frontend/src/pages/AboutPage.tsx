import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { FaShieldAlt, FaBullseye, FaUsers, FaMedal, FaHandshake, FaLightbulb } from "react-icons/fa";
import { useEffect, useState } from "react";

const AboutPage = () => {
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
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
            alt="Office interior"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`h-px w-16 bg-accent mb-8 mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>About Us</h1>
          <p className={`mt-6 text-lg text-white/70 leading-relaxed max-w-xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Get to know Chada Accounting and Paralegal — your trusted partner for financial and legal excellence.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Our Story</p>
              <h2 className="text-3xl font-bold text-foreground tracking-tight mb-6">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                Chada Accounting and Paralegal is a professional firm offering comprehensive accounting and paralegal services. We serve businesses of all sizes and individuals, providing expert guidance in financial management and legal documentation.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our team of experienced professionals is committed to delivering accurate, reliable, and timely solutions that help our clients achieve their goals. We pride ourselves on building long-term relationships based on trust and exceptional service.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                With over a decade of experience serving clients across various industries, we understand the unique challenges businesses face. Our approach combines technical expertise with personalized attention, ensuring every client receives solutions tailored to their specific needs.
              </p>
              <Link to="/contact">
                <Button variant="hero" size="lg">
                  Get in Touch <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="animate-in fade-in slide-in-from-right duration-700">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Professional team"
                className="rounded-xl shadow-xl w-full h-[420px] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Purpose */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                alt="Mission"
                className="rounded-xl shadow-xl w-full h-[380px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="animate-in fade-in slide-in-from-right duration-700">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">What Drives Us</p>
              <h2 className="text-3xl font-bold text-foreground tracking-tight mb-6">Our Mission & Purpose</h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                Our mission is to provide accessible, high-quality accounting and paralegal services that empower our clients to make informed financial and legal decisions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We believe every business and individual deserves professional guidance — delivered with clarity, integrity, and care. Our purpose is to simplify the complex so you can focus on what matters most.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through continuous learning and adaptation to industry changes, we ensure our clients always receive the most current and effective solutions for their unique situations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 animate-in fade-in slide-in-from-bottom duration-700">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Our Core Values</p>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">What We Stand For</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FaBullseye, title: "Our Mission", desc: "To provide accessible, high-quality accounting and paralegal services that empower our clients to make informed decisions." },
              { icon: FaShieldAlt, title: "Integrity", desc: "We uphold the highest standards of professional ethics and transparency in everything we do." },
              { icon: FaUsers, title: "Client Focus", desc: "Every solution we deliver is tailored to the unique needs of our clients, ensuring personalized attention and care." },
              { icon: FaMedal, title: "Excellence", desc: "We continuously strive for excellence, staying current with industry standards and best practices." },
              { icon: FaHandshake, title: "Trust", desc: "We build long-term relationships with our clients based on honesty, reliability, and consistent results." },
              { icon: FaLightbulb, title: "Innovation", desc: "We embrace modern tools and approaches to deliver smarter, faster, and more effective solutions." },
            ].map((item, index) => (
              <div key={item.title} className={`rounded-xl border border-border bg-white p-8 hover:shadow-md hover:border-accent transition-all animate-in fade-in slide-in-from-bottom duration-500 delay-${index * 100}`}>
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience / Our Team */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 animate-in fade-in slide-in-from-bottom duration-700">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Our Experience</p>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">Trusted by Hundreds of Clients</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-left duration-700">
              {[
                { num: "10+", label: "Years Experience" },
                { num: "500+", label: "Clients Served" },
                { num: "98%", label: "Client Satisfaction" },
                { num: "2", label: "Core Service Areas" },
              ].map((stat, index) => (
                <div key={stat.label} className={`rounded-xl border border-border bg-white p-8 text-center hover:shadow-md transition-shadow animate-in fade-in zoom-in duration-500 delay-${index * 100}`}>
                  <div className="text-4xl font-bold text-accent mb-2">{stat.num}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="animate-in fade-in slide-in-from-right duration-700">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
                alt="Our team"
                className="rounded-xl shadow-xl w-full h-[380px] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0f2044] text-center">
        <div className="max-w-[1280px] mx-auto px-6 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to work with us?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">Let's discuss how we can help your business grow with confidence.</p>
          <Link to="/contact">
            <Button variant="hero" size="lg">Contact Us <ArrowRight className="h-4 w-4 ml-1" /></Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
