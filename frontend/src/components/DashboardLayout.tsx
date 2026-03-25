import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt, FaFileInvoiceDollar, FaFolderOpen,
  FaChartBar, FaUser, FaCog, FaBars, FaTimes,
  FaSignOutAlt, FaBell
} from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/Logo";

const navItems = [
  { icon: FaTachometerAlt, label: "Overview", href: "/dashboard" },
  { icon: FaFileInvoiceDollar, label: "My Services", href: "/dashboard/services" },
  { icon: FaFolderOpen, label: "Documents", href: "/dashboard/documents" },
  { icon: FaChartBar, label: "Reports", href: "/dashboard/reports" },
  { icon: FaUser, label: "Profile", href: "/dashboard/profile" },
  { icon: FaCog, label: "Settings", href: "/dashboard/settings" },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0a1628] text-white flex flex-col transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}>

        {/* Logo */}
        <div className="flex items-center gap-2 px-5 py-4 border-b border-white/10">
          <Logo variant="light" size="sm" />
          <button className="ml-auto lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${active ? "bg-accent text-white" : "text-white/60 hover:bg-white/10 hover:text-white"}`}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors w-full"
          >
            <FaSignOutAlt className="h-4 w-4 flex-shrink-0" />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-foreground" onClick={() => setSidebarOpen(true)}>
              <FaBars className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-semibold text-foreground">
                {navItems.find((n) => n.href === location.pathname)?.label ?? "Dashboard"}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
              <FaBell className="h-4 w-4 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent" />
            </button>
            <div className="h-9 w-9 rounded-full bg-accent/10 flex items-center justify-center">
              <FaUser className="h-4 w-4 text-accent" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
