import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  FaFileInvoiceDollar, FaBalanceScale, FaFileAlt, FaClock,
  FaBell, FaUser, FaChartBar, FaArrowRight
} from "react-icons/fa";

const recentActivity = [
  { icon: FaFileInvoiceDollar, text: "Tax return submitted for review", time: "2 hours ago" },
  { icon: FaFileAlt, text: "Contract review completed", time: "1 day ago" },
  { icon: FaBalanceScale, text: "Business registration documents ready", time: "3 days ago" },
  { icon: FaChartBar, text: "Financial report generated", time: "1 week ago" },
];

const quickLinks = [
  { icon: FaFileInvoiceDollar, label: "Accounting Services", href: "/services/accounting", desc: "View your accounting services" },
  { icon: FaBalanceScale, label: "Paralegal Services", href: "/services/paralegal", desc: "View your legal services" },
  { icon: FaFileAlt, label: "Request a Quote", href: "/request-quote", desc: "Get a personalized quote" },
  { icon: FaBell, label: "Contact Us", href: "/contact", desc: "Get in touch with our team" },
];

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <div className="bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back to your Chada account</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-accent/10 flex items-center justify-center">
              <FaUser className="h-4 w-4 text-accent" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground">My Account</p>
              <p className="text-xs text-muted-foreground">Client Portal</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-10">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {[
            { icon: FaFileInvoiceDollar, label: "Active Services", value: "3" },
            { icon: FaFileAlt, label: "Documents", value: "12" },
            { icon: FaClock, label: "Pending Items", value: "2" },
            { icon: FaChartBar, label: "Reports", value: "5" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-white p-6">
              <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <stat.icon className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Quick Links */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5">Quick Access</h2>
            <div className="space-y-3">
              {quickLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                >
                  <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <FaArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-accent transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-xl border border-border bg-white p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{item.text}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-8 rounded-xl bg-[#0f2044] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">Need assistance?</h3>
            <p className="text-white/60 text-sm">Our team is ready to help you with any accounting or legal matter.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link to="/contact">
              <Button variant="hero" size="sm">Contact Us</Button>
            </Link>
            <Link to="/request-quote">
              <Button variant="hero-outline" size="sm">Request a Quote</Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
