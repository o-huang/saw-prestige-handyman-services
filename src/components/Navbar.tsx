import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { business, navLinks } from "@/lib/business";
import { Logo } from "./Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isDarkBackground = !scrolled && location.pathname === "/";

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5",
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={() => window.scrollTo(0, 0)}
            aria-label={`${business.name} home`}
          >
            <Logo light={isDarkBackground} />
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-8"
          >
            <div className="flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => window.scrollTo(0, 0)}
                  className={cn(
                    "text-sm font-medium transition-colors py-2 whitespace-nowrap",
                    location.pathname === link.path
                      ? isDarkBackground
                        ? "text-white font-semibold"
                        : "text-primary font-semibold"
                      : isDarkBackground
                        ? "text-white/80 hover:text-white"
                        : "text-muted-foreground hover:text-primary",
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.name} at ${business.phone}`}
              className="rounded-full px-5 py-2.5 bg-accent text-accent-foreground hover:bg-accent/90 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-2 whitespace-nowrap"
            >
              <Phone aria-hidden="true" className="w-4 h-4" />
              {business.phone}
            </a>
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            className={cn(
              "lg:hidden p-2",
              isDarkBackground ? "text-white" : "text-foreground",
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-menu" : undefined}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            {isOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="lg:hidden absolute top-full left-0 w-full bg-background border-b shadow-lg animate-in slide-in-from-top-2 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => {
                  window.scrollTo(0, 0);
                  setIsOpen(false);
                }}
                className={cn(
                  "p-2 text-base font-medium rounded-md",
                  location.pathname === link.path
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-accent/10",
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.name} at ${business.phone}`}
              className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-bold rounded-full py-2.5 flex items-center justify-center gap-2"
            >
              <Phone aria-hidden="true" className="w-4 h-4" />
              {business.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
