import { Link } from "react-router-dom";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Request a Quote", href: "/request-quote" },
  ],
  services: [
    { label: "Accounting", href: "/services#accounting" },
    { label: "Paralegal", href: "/services#paralegal" },
  ],
  industries: [
    { label: "Real Estate", href: "/industries#real-estate" },
    { label: "Small Business", href: "/industries#small-business" },
    { label: "Corporates", href: "/industries#corporates" },
    { label: "Individuals", href: "/industries#individuals" },
  ],
};

const Footer = () => {
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Background wordmark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
        <span className="text-[20vw] font-bold tracking-tighter">CHADA</span>
      </div>

      <div className="container relative py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="text-xl font-bold tracking-tight mb-4">
              CHADA<span className="font-normal opacity-60 ml-1">Accounting</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Professional accounting and paralegal services you can trust. Precision in every entry. Clarity in every counsel.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-50 mb-4">Industries</h4>
            <ul className="space-y-2.5">
              {footerLinks.industries.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-50">© {new Date().getFullYear()} Chada Accounting and Paralegal. All rights reserved.</p>
          <div className="flex gap-4">
            {["LinkedIn", "Twitter", "Facebook"].map((social) => (
              <a key={social} href="#" className="text-xs opacity-50 hover:opacity-100 transition-opacity">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
