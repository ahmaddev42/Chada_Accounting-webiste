import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const services = [
  "Bookkeeping",
  "Tax Preparation",
  "Tax Planning",
  "Payroll Services",
  "Financial Reporting",
  "Business Registration",
  "Contract Review",
  "Dispute Support",
  "Other",
];

const RequestQuotePage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Quote Requested!", description: "We'll prepare a personalized quote for you." });
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <>
      <section className="py-20 bg-primary">
        <div className="container">
          <div className="max-w-3xl">
            <div className="h-px w-16 bg-accent mb-8" />
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">Request a Quote</h1>
            <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed">
              Tell us about your needs and we'll get back to you with a personalized quote.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="container max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Name</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Your full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Your phone number" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Service Required</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                required
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message</label>
              <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="Describe your requirements..." />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">Submit Quote Request</Button>
          </form>
        </div>
      </section>
    </>
  );
};

export default RequestQuotePage;
