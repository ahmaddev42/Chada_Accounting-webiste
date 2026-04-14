import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FaUser, FaEnvelope, FaPhone, FaCommentAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ContactPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ContactFormData>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      toast({ title: "Message Sent!", description: "We'll get back to you shortly." });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[280px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
            alt="Contact us"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[#0f2044]/85" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
          <div className={`h-px w-16 bg-accent mb-8 mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
          <h1 className={`text-4xl md:text-5xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Contact Us</h1>
          <p className={`mt-6 text-lg text-white/70 leading-relaxed max-w-xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Get in touch with our team. We're here to help.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[860px] mx-auto px-6">

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 animate-in fade-in slide-in-from-bottom duration-700">
            <h2 className="text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
            <p className="text-muted-foreground text-sm mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      id="name" name="name" type="text"
                      value={form.name} onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border bg-slate-50 outline-none transition-colors
                        focus:ring-2 focus:ring-accent/30 focus:border-accent focus:bg-white
                        ${errors.name ? "border-red-400" : "border-input"}`}
                    />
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
                    <input
                      id="email" name="email" type="email"
                      value={form.email} onChange={handleChange}
                      placeholder="your@email.com"
                      className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border bg-slate-50 outline-none transition-colors
                        focus:ring-2 focus:ring-accent/30 focus:border-accent focus:bg-white
                        ${errors.email ? "border-red-400" : "border-input"}`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                <div className="relative">
                  <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    id="phone" name="phone" type="tel"
                    value={form.phone} onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-input bg-slate-50 outline-none transition-colors focus:ring-2 focus:ring-accent/30 focus:border-accent focus:bg-white"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FaCommentAlt className="absolute left-3 top-3.5 h-3.5 w-3.5 text-muted-foreground" />
                  <textarea
                    id="message" name="message" rows={6}
                    value={form.message} onChange={handleChange}
                    placeholder="How can we help you?"
                    className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border bg-slate-50 outline-none transition-colors resize-none
                      focus:ring-2 focus:ring-accent/30 focus:border-accent focus:bg-white
                      ${errors.message ? "border-red-400" : "border-input"}`}
                  />
                </div>
                {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                We typically respond within 1 business day.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Info Strip */}
      <section className="py-16 bg-[#0f2044]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom duration-700">
            <h2 className="text-2xl font-bold text-white mb-2">Get in Touch</h2>
            <p className="text-white/60 text-sm">Reach out to us and we'll respond within one business day.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: FaMapMarkerAlt, label: "Office", value: "Toronto, Ontario, Canada" },
              { icon: FaEnvelope, label: "Email", value: "info@chadaaccounting.com", href: "mailto:info@chadaaccounting.com" },
              { icon: FaPhone, label: "Phone", value: "+1 (555) 000-0000", href: "tel:+15550000000" },
              { icon: FaClock, label: "Hours", value: "Mon – Fri, 9am – 5pm EST" },
            ].map((item, index) => (
              <div key={item.label} className={`flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in duration-500 delay-${index * 100}`}>
                <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-white hover:text-accent transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-white">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
