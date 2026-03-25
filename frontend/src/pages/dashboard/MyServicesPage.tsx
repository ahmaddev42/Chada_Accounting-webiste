import { Link } from "react-router-dom";
import { FaFileInvoiceDollar, FaBalanceScale, FaMoneyCheckAlt, FaArrowRight, FaCheckCircle, FaClock } from "react-icons/fa";

const services = [
  {
    icon: FaFileInvoiceDollar,
    title: "Tax Preparation",
    category: "Accounting",
    status: "In Progress",
    statusColor: "bg-orange-50 text-orange-500",
    desc: "Personal and business tax return filing for the current fiscal year.",
    progress: 65,
  },
  {
    icon: FaMoneyCheckAlt,
    title: "Payroll Services",
    category: "Accounting",
    status: "Active",
    statusColor: "bg-green-50 text-green-600",
    desc: "Monthly payroll processing, deductions, and CRA remittances.",
    progress: 100,
  },
  {
    icon: FaBalanceScale,
    title: "Contract Review",
    category: "Paralegal",
    status: "Completed",
    statusColor: "bg-blue-50 text-blue-600",
    desc: "Review of vendor service agreement and employment contracts.",
    progress: 100,
  },
];

const MyServicesPage = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold text-foreground">My Services</h2>
        <p className="text-sm text-muted-foreground mt-1">Track and manage your active services</p>
      </div>
      <Link to="/request-quote"
        className="inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors">
        Add Service <FaArrowRight className="h-3 w-3" />
      </Link>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {services.map((s) => (
        <div key={s.title} className="rounded-xl border border-border bg-white p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="h-11 w-11 rounded-xl bg-accent/10 flex items-center justify-center">
              <s.icon className="h-5 w-5 text-accent" />
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${s.statusColor}`}>
              {s.status}
            </span>
          </div>
          <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
          <p className="text-xs text-accent font-medium mb-3">{s.category}</p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{s.progress}%</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${s.progress}%` }} />
            </div>
          </div>
        </div>
      ))}

      {/* Add new */}
      <Link to="/request-quote"
        className="rounded-xl border-2 border-dashed border-border bg-white p-6 flex flex-col items-center justify-center text-center hover:border-accent hover:bg-accent/5 transition-all group min-h-[200px]">
        <div className="h-11 w-11 rounded-xl bg-slate-100 flex items-center justify-center mb-3 group-hover:bg-accent/10 transition-colors">
          <FaArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
        </div>
        <p className="text-sm font-medium text-muted-foreground group-hover:text-accent transition-colors">Request New Service</p>
      </Link>
    </div>

    {/* Info */}
    <div className="rounded-xl border border-border bg-white p-6">
      <h3 className="font-semibold text-foreground mb-4">Service Status Guide</h3>
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: FaClock, label: "In Progress", desc: "Service is currently being worked on", color: "bg-orange-50 text-orange-500" },
          { icon: FaCheckCircle, label: "Active", desc: "Service is running and up to date", color: "bg-green-50 text-green-600" },
          { icon: FaCheckCircle, label: "Completed", desc: "Service has been fully delivered", color: "bg-blue-50 text-blue-600" },
        ].map((item) => (
          <div key={item.label} className="flex items-start gap-3">
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>
              <item.icon className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default MyServicesPage;
