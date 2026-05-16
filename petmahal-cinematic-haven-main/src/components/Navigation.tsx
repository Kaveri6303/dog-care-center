import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, PawPrint } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent"
          : "glass-dark shadow-elegant"
      }`}
    >
      <nav className="container-px flex items-center justify-between h-20 max-w-[1400px] mx-auto">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold transition-transform group-hover:scale-110">
            <PawPrint className="w-5 h-5 text-charcoal" />
          </div>
          <div className="leading-tight">
            <div className="font-serif text-xl tracking-tight text-background">PetMahal</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Luxury Pet Care</div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="px-4 py-2 text-sm font-medium text-background/85 hover:text-gold transition-colors relative group"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
                <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/booking"
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-gold text-charcoal font-medium text-sm shadow-gold hover:scale-105 transition-transform"
        >
          Book a Stay
        </Link>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-background"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden glass-dark border-t border-white/5 animate-fade-in">
          <ul className="container-px py-6 flex flex-col gap-1 max-w-[1400px] mx-auto">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="block px-4 py-3 text-background/90 rounded-lg hover:bg-white/5"
                  activeProps={{ className: "text-gold" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                to="/booking"
                className="block text-center px-5 py-3 rounded-full bg-gradient-gold text-charcoal font-medium"
              >
                Book a Stay
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
