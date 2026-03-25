import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FaUser, FaEnvelope, FaPhone, FaCommentAlt, FaListAlt } from "react-icons/fa";

const serviceOptions = [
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

interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const RequestQuotePage = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<QuoteFormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<QuoteFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<QuoteFormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.service) newErrors.service = "Please select a service";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof QuoteFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // TODO: replace with real API call
      // await fetch("/api/quote", { method: "POST", body: JSON.stringify(form) });
      await new Promise((r) => setTimeout(r, 800));
      toast({ title: "Quote Requested!", description: "We'll prepare a personalized quote for you." });
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: keyof QuoteFormData) =>
    `w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border bg-white outline-none transition-colors
    focus:ring-2 focus:ring-accent/30 focus:border-accent
    ${errors[field] ? "border-red-400" : "border-input"}`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[280px] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80" alt="Request a Quote" className="w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className="h-px w-16 bg-accent mb-8 mx-auto" />
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Request a Quote</h1>
          <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
            Tell us about your needs and we'll get back to you with a personalized quote.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 bg-white">
        <div className="max-w-[680px] mx-auto px-6">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            <div className="grid sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input id="name" name="name" type="text" value={form.name} onChange={handleChange}
                    placeholder="Your full name" className={inputClass("name")} />
                </div>
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="your@email.com" className={inputClass("email")} />
                </div>
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-input bg-white outline-none transition-colors focus:ring-2 focus:ring-accent/30 focus:border-accent" />
              </div>
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-foreground mb-1.5">
                Service Required <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaListAlt className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <select id="service" name="service" value={form.service} onChange={handleChange}
                  className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border bg-white outline-none transition-colors appearance-none
                    focus:ring-2 focus:ring-accent/30 focus:border-accent
                    ${errors.service ? "border-red-400" : "border-input"}`}>
                  <option value="">Select a service</option>
                  {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Message</label>
              <div className="relative">
                <FaCommentAlt className="absolute left-3 top-3.5 h-3.5 w-3.5 text-muted-foreground" />
                <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange}
                  placeholder="Describe your requirements..."
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-input bg-white outline-none transition-colors resize-none focus:ring-2 focus:ring-accent/30 focus:border-accent" />
              </div>
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              {loading ? "Submitting..." : "Submit Quote Request"}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
};

export default RequestQuotePage;
