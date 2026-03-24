import { BookOpen, FileText, Calculator, DollarSign, BarChart3, Scale, Building, FileCheck, ShieldAlert } from "lucide-react";

const services = {
  accounting: [
    { icon: BookOpen, title: "Bookkeeping", desc: "Managing daily financial records, tracking transactions, and maintaining accurate books for your business." },
    { icon: Calculator, title: "Tax Preparation", desc: "Professional filing of personal and business taxes, ensuring compliance and maximizing deductions." },
    { icon: FileText, title: "Tax Planning", desc: "Strategic planning to help clients minimize tax liability through legal and effective methods." },
    { icon: DollarSign, title: "Payroll Services", desc: "Complete payroll management including employee salaries, deductions, and compliance with regulations." },
    { icon: BarChart3, title: "Financial Reporting", desc: "Detailed reports on business performance, cash flow, and financial health to support decision-making." },
  ],
  paralegal: [
    { icon: Building, title: "Business Registration", desc: "Assisting with company formation, registrations, and all required legal documentation to start your business." },
    { icon: FileCheck, title: "Contract Review", desc: "Thorough review of legal agreements and contracts to protect your interests and ensure fair terms." },
    { icon: ShieldAlert, title: "Dispute Support", desc: "Professional assistance in small legal matters, mediation support, and dispute resolution guidance." },
  ],
};

const ServicesPage = () => {
  return (
    <>
      <section className="py-20 bg-primary">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-px w-16 bg-accent mb-8" />
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">Our Services</h1>
            <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed">
              Comprehensive accounting and paralegal solutions tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Accounting */}
      <section id="accounting" className="py-20 bg-surface scroll-mt-20">
        <div className="container max-w-5xl">
          <div className="flex items-center gap-3 mb-2">
            <Scale className="h-6 w-6 text-accent" />
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Financial Services</p>
          </div>
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-10">Accounting Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.accounting.map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-surface p-6 transition-all hover:border-accent hover:shadow-md">
                <s.icon className="h-8 w-8 text-accent mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paralegal */}
      <section id="paralegal" className="py-20 bg-surface-alt scroll-mt-20">
        <div className="container max-w-5xl">
          <div className="flex items-center gap-3 mb-2">
            <Scale className="h-6 w-6 text-accent" />
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Legal Services</p>
          </div>
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-10">Paralegal Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.paralegal.map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-surface p-6 transition-all hover:border-accent hover:shadow-md">
                <s.icon className="h-8 w-8 text-accent mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
