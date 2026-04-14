import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FaBalanceScale, FaArrowRight, FaCheckCircle, FaBuilding, FaFileContract, FaGavel } from "react-icons/fa";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: FaBuilding,
    title: "Business Registration",
    desc: "Helping set up companies from the ground up — from choosing the right business structure to completing all required legal documentation to launch your business.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=80",
    points: ["Business name registration", "Federal & provincial incorporation", "Articles of incorporation drafting", "CRA business number registration"],
    animateFrom: "left",
  },
  {
    icon: FaFileContract,
    title: "Contract Review",
    desc: "Checking legal agreements thoroughly to protect your interests, identify unfair terms, and ensure every contract you sign works in your favour.",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=700&q=80",
    points: ["Service & vendor agreement review", "Employment contract analysis", "Partnership agreement drafting", "Non-disclosure agreement preparation"],
    animateFrom: "right",
  },
  {
    icon: FaGavel,
    title: "Dispute Support",
    desc: "Helping in small legal matters, providing mediation support, and offering professional dispute resolution guidance to protect your rights.",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&h=500&fit=crop&q=80",
    points: ["Small claims court preparation", "Demand letter drafting", "Mediation document support", "Legal correspondence assistance"],
    animateFrom: "bottom",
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

const ParalegalServicesPage = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden min-h-[340px] flex items-center">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1920&q=80" alt="Paralegal Services" className="w-full h-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-[#0f2044]/85" />
      </div>
      <div className="relative max-w-[1280px] mx-auto px-6 py-20 text-center w-full">
        <div className="inline-flex items-center gap-2 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
          <FaBalanceScale className="h-3.5 w-3.5" /> Services
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Paralegal Services</h1>
        <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
          Clarity in every counsel — business registration, contract review, and dispute support.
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
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Need legal support?</h2>
        <p className="text-white/60 mb-8 max-w-lg mx-auto">Our paralegal team is ready to help you navigate any legal matter with confidence.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/contact"><Button variant="hero" size="lg">Contact Us <FaArrowRight className="ml-2 h-3.5 w-3.5" /></Button></Link>
          <Link to="/request-quote"><Button variant="hero-outline" size="lg">Request a Quote</Button></Link>
        </div>
      </div>
    </section>
  </>
);

export default ParalegalServicesPage;
