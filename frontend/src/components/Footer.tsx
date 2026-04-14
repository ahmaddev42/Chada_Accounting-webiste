import { Link } from "react-router-dom";
import { FaTwitter, FaFacebook, FaInstagram } from "react-icons/fa";
import Logo from "@/components/Logo";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Request a Quote", href: "/request-quote" },
  ],
  services: [
    { label: "Accounting", href: "/services/accounting" },
    { label: "Paralegal", href: "/services/paralegal" },
  ],
  industries: [
    { label: "Real Estate", href: "/industries/real-estate" },
    { label: "Small Business", href: "/industries/small-business" },
    { label: "Corporates", href: "/industries/corporates" },
    { label: "Individuals", href: "/industries/individuals" },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-3">
              <Logo variant="light" size="sm" />
            </div>
            <p className="text-sm opacity-60 leading-relaxed">
              Professional accounting and paralegal services you can trust. Precision in every entry. Clarity in every counsel.
            </p>
            <div className="flex gap-2.5 mt-5">
              <a href="https://www.facebook.com/chadhaaccountingNparalegal/" target="_blank" rel="noopener noreferrer" className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <FaFacebook className="h-3.5 w-3.5" />
              </a>
              <a href="https://www.instagram.com/chadhaccntng/" target="_blank" rel="noopener noreferrer" className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <FaInstagram className="h-3.5 w-3.5" />
              </a>
              <a href="https://x.com/ChadhaAccountng" target="_blank" rel="noopener noreferrer" className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <FaTwitter className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-40 mb-3">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-60 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-40 mb-3">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-60 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-40 mb-3">Industries</h4>
            <ul className="space-y-2">
              {footerLinks.industries.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-60 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-sm opacity-40">© {new Date().getFullYear()} Chada Accounting and Paralegal. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/" className="text-sm opacity-40 hover:opacity-80 transition-opacity">Home</Link>
            <Link to="/services" className="text-sm opacity-40 hover:opacity-80 transition-opacity">Services</Link>
            <Link to="/about" className="text-sm opacity-40 hover:opacity-80 transition-opacity">About</Link>
            <Link to="/contact" className="text-sm opacity-40 hover:opacity-80 transition-opacity">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
