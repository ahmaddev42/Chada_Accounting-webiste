import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Accounting Services", href: "/services#accounting", desc: "Bookkeeping, tax, payroll & reporting" },
      { label: "Paralegal Services", href: "/services#paralegal", desc: "Business registration, contracts & disputes" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Real Estate", href: "/industries#real-estate", desc: "Property buyers, sellers & investors" },
      { label: "Small Business", href: "/industries#small-business", desc: "Startups & small companies" },
      { label: "Corporates", href: "/industries#corporates", desc: "Large company accounting & compliance" },
      { label: "Individuals", href: "/industries#individuals", desc: "Personal tax & legal documentation" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-foreground">
          CHADA<span className="font-normal text-muted-foreground ml-1">Accounting</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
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

              {link.children && activeDropdown === link.label && (
                <div className="absolute top-full left-0 mt-1 w-72 rounded-lg border border-border bg-surface p-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block rounded-md px-3 py-2.5 transition-colors hover:bg-surface-alt"
                    >
                      <div className="text-sm font-medium text-foreground">{child.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{child.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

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
        <div className="lg:hidden border-t border-border bg-surface px-4 pb-4">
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
                  className="block py-2 pl-4 text-sm text-muted-foreground"
                  onClick={() => setMobileOpen(false)}
                >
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
