import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import { business, navLinks } from "@/lib/business";
import { Logo } from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-[#0B1426] text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <Link
              to="/"
              onClick={() => window.scrollTo(0, 0)}
              aria-label={`${business.name} home`}
              className="inline-block"
            >
              <Logo light />
            </Link>
            <p className="text-white/70 max-w-xs">
              Quality work for your home, big or small. Clear communication,
              fair pricing, and respect for you.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <nav aria-label="Footer Navigation">
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={() => window.scrollTo(0, 0)}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone
                  aria-hidden="true"
                  className="h-5 w-5 text-accent shrink-0"
                />
                <a
                  href={business.phoneHref}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  aria-hidden="true"
                  className="h-5 w-5 text-accent shrink-0"
                />
                <span className="text-white/70">{business.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin
                  aria-hidden="true"
                  className="h-5 w-5 text-accent shrink-0"
                />
                <span className="text-white/70">Serving {business.area}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/50">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
