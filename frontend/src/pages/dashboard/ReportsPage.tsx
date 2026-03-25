import { FaChartBar, FaChartLine, FaChartPie, FaDownload, FaArrowUp, FaArrowDown } from "react-icons/fa";

const reports = [
  { icon: FaChartBar, title: "Q1 Financial Report", period: "Jan – Mar 2026", type: "Financial", date: "Apr 1, 2026" },
  { icon: FaChartLine, title: "Annual Tax Summary 2024", period: "Full Year 2024", type: "Tax", date: "Mar 15, 2026" },
  { icon: FaChartPie, title: "Payroll Summary – March", period: "March 2026", type: "Payroll", date: "Mar 31, 2026" },
  { icon: FaChartBar, title: "Q4 Financial Report", period: "Oct – Dec 2025", type: "Financial", date: "Jan 5, 2026" },
];

const typeColors: Record<string, string> = {
  Financial: "bg-blue-50 text-blue-600",
  Tax: "bg-green-50 text-green-600",
  Payroll: "bg-orange-50 text-orange-500",
};

const ReportsPage = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-xl font-semibold text-foreground">Reports</h2>
      <p className="text-sm text-muted-foreground mt-1">View your financial and business reports</p>
    </div>

    {/* Summary cards */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { label: "Total Revenue", value: "$84,200", change: "+12%", up: true },
        { label: "Total Expenses", value: "$31,500", change: "-4%", up: false },
        { label: "Net Profit", value: "$52,700", change: "+18%", up: true },
        { label: "Tax Payable", value: "$8,400", change: "+2%", up: false },
      ].map((item) => (
        <div key={item.label} className="rounded-xl border border-border bg-white p-5">
          <p className="text-xs text-muted-foreground mb-2">{item.label}</p>
          <p className="text-xl font-bold text-foreground mb-1">{item.value}</p>
          <div className={`flex items-center gap-1 text-xs font-medium ${item.up ? "text-green-600" : "text-red-500"}`}>
            {item.up ? <FaArrowUp className="h-3 w-3" /> : <FaArrowDown className="h-3 w-3" />}
            {item.change} vs last period
          </div>
        </div>
      ))}
    </div>

    {/* Reports list */}
    <div className="rounded-xl border border-border bg-white overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground">All Reports</h3>
      </div>
      <div className="divide-y divide-border">
        {reports.map((r) => (
          <div key={r.title} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <r.icon className="h-4 w-4 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{r.title}</p>
              <p className="text-xs text-muted-foreground">{r.period} · Generated {r.date}</p>
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full hidden sm:inline-flex ${typeColors[r.type]}`}>
              {r.type}
            </span>
            <button className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-colors">
              <FaDownload className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ReportsPage;
