import { Shield, Target, Users, Award } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <section className="py-20 bg-primary">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-px w-16 bg-accent mb-8" />
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">About Us</h1>
            <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed">
              Get to know Chada Accounting and Paralegal — your trusted partner for financial and legal excellence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-6">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            Chada Accounting and Paralegal is a professional firm offering comprehensive accounting and paralegal services. We serve businesses of all sizes and individuals, providing expert guidance in financial management and legal documentation.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Our team of experienced professionals is committed to delivering accurate, reliable, and timely solutions that help our clients achieve their goals. We pride ourselves on building long-term relationships based on trust and exceptional service.
          </p>
        </div>
      </section>

      <section className="py-20 bg-surface-alt">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Target, title: "Our Mission", desc: "To provide accessible, high-quality accounting and paralegal services that empower our clients to make informed financial and legal decisions." },
              { icon: Shield, title: "Integrity", desc: "We uphold the highest standards of professional ethics and transparency in everything we do." },
              { icon: Users, title: "Client Focus", desc: "Every solution we deliver is tailored to the unique needs of our clients, ensuring personalized attention and care." },
              { icon: Award, title: "Excellence", desc: "We continuously strive for excellence in our work, staying current with industry standards and best practices." },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-border bg-surface p-8">
                <item.icon className="h-8 w-8 text-accent mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
