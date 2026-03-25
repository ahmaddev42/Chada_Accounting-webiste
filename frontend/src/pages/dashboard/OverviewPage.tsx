import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  FaFileInvoiceDollar, FaBalanceScale, FaFolderOpen, FaChartBar,
  FaClock, FaCheckCircle, FaArrowRight, FaBell
} from "react-icons/fa";

const stats = [
  { icon: FaFileInvoiceDollar, label: "Active Services", value: "3", color: "bg-blue-50 text-blue-600" },
  { icon: FaFolderOpen, label: "Documents", value: "12", color: "bg-green-50 text-green-600" },
  { icon: FaClock, label: "Pending Items", value: "2", color: "bg-orange-50 text-orange-600" },
  { icon: FaChartBar, label: "Reports", value: "5", color: "bg-purple-50 text-purple-600" },
];

const recentActivity = [
  { icon: FaFileInvoiceDollar, text: "Tax return submitted for review", time: "2 hours ago", status: "pending" },
  { icon: FaCheckCircle, text: "Contract review completed", time: "1 day ago", status: "done" },
  { icon: FaBalanceScale, text: "Business registration documents ready", time: "3 days ago", status: "done" },
  { icon: FaChartBar, text: "Q1 Financial report generated", time: "1 week ago", status: "done" },
];

const OverviewPage = () => (
  <div className="space-y-6">
    {/* Welcome */}
    <div className="rounded-xl bg-[#0f2044] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Welcome back!</h2>
        <p className="text-white/60 text-sm">Here's a summary of your account activity.</p>
      </div>
      <div className="flex gap-3 flex-wrap">
        <Link to="/request-quote"><Button variant="hero" size="sm">Request a Quote</Button></Link>
        <Link to="/contact"><Button variant="hero-outline" size="sm">Contact Us</Button></Link>
      </div>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl border border-border bg-white p-5">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center mb-4 ${s.color}`}>
            <s.icon className="h-4 w-4" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">{s.value}</div>
          <div className="text-sm text-muted-foreground">{s.label}</div>
        </div>
      ))}
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {/* Recent Activity */}
      <div className="rounded-xl border border-border bg-white p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-foreground">Recent Activity</h3>
          <FaBell className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="space-y-4">
          {recentActivity.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5
                ${item.status === "done" ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-500"}`}>
                <item.icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground">{item.text}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                ${item.status === "done" ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-500"}`}>
                {item.status === "done" ? "Done" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="rounded-xl border border-border bg-white p-6">
        <h3 className="font-semibold text-foreground mb-5">Quick Access</h3>
        <div className="space-y-2">
          {[
            { icon: FaFileInvoiceDollar, label: "My Services", href: "/dashboard/services", desc: "View active services" },
            { icon: FaFolderOpen, label: "Documents", href: "/dashboard/documents", desc: "Access your files" },
            { icon: FaChartBar, label: "Reports", href: "/dashboard/reports", desc: "View financial reports" },
            { icon: FaBalanceScale, label: "Paralegal Services", href: "/services/paralegal", desc: "Legal service info" },
          ].map((item) => (
            <Link key={item.label} to={item.href}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
              <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="h-4 w-4 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <FaArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-accent transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default OverviewPage;
