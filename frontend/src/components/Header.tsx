import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaCalculator, FaBalanceScale, FaHome, FaBriefcase, FaBuilding, FaUsers } from "react-icons/fa";
import Logo from "@/components/Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Accounting Services", href: "/services/accounting", desc: "Bookkeeping, tax prep, tax planning, payroll & financial reporting", icon: FaCalculator },
      { label: "Paralegal Services", href: "/services/paralegal", desc: "Business registration, contract review & dispute support", icon: FaBalanceScale },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Real Estate", href: "/industries/real-estate", desc: "Property tax planning & legal docs for buyers, sellers & investors", icon: FaHome },
      { label: "Small Business", href: "/industries/small-business", desc: "Accounting, payroll, GST/HST & business registration for startups", icon: FaBriefcase },
      { label: "Corporates", href: "/industries/corporates", desc: "Corporate tax, financial reporting & regulatory compliance", icon: FaBuilding },
      { label: "Individuals", href: "/industries/individuals", desc: "Personal tax filing, immigration support & legal documentation", icon: FaUsers },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-[1280px] mx-auto px-6 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <Logo variant="dark" size="sm" />
        </Link>

        {/* Desktop Nav - centered */}
        <nav className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={link.href}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-muted ${
                  location.pathname === link.href ? "text-accent" : "text-foreground"
                }`}
              >
                {link.label}
                {link.children && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>

              {link.children && (
                <div 
                  className={`absolute top-full left-0 mt-1 w-72 rounded-lg border border-border bg-white p-2 shadow-lg transition-all duration-200 ease-out ${
                    activeDropdown === link.label 
                      ? 'opacity-100 translate-y-0 visible' 
                      : 'opacity-0 -translate-y-1 invisible'
                  }`}
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-slate-50"
                    >
                      <child.icon className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-foreground">{child.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{child.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link to="/request-quote">
            <Button variant="hero" size="sm">Request a Quote</Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white px-4 pb-4">
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link
                to={link.href}
                className="block py-3 text-sm font-medium text-foreground border-b border-border"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.label}
                  to={child.href}
                  className="flex items-center gap-2 py-2 pl-4 text-sm text-muted-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  <child.icon className="h-3.5 w-3.5 text-accent" />
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex gap-3 mt-4">
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" size="sm">Login</Button>
            </Link>
            <Link to="/request-quote" onClick={() => setMobileOpen(false)}>
              <Button variant="hero" size="sm">Request a Quote</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
