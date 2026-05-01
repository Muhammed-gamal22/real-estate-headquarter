import { Link, NavLink, useLocation } from "react-router-dom";
import { Building2, Menu, X, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/", label: "الرئيسية" },
  { to: "/properties", label: "العقارات" },
  { to: "/projects", label: "المشاريع" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
];

const SiteNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const isHome = location.pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent border-b border-transparent"
          : "bg-[hsl(220_30%_7%/0.85)] backdrop-blur-xl border-b border-[hsl(40_30%_25%/0.2)]"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
            <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
          </div>
          <div>
            <h1 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)]">عقاري</h1>
            <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">LUXURY ESTATES</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-lg transition-all relative ${
                  isActive
                    ? "text-[hsl(40_70%_60%)]"
                    : "text-[hsl(40_15%_85%)] hover:text-[hsl(40_70%_60%)]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {it.label}
                  {isActive && (
                    <span className="absolute -bottom-1 right-1/2 translate-x-1/2 w-6 h-0.5 gold-gradient rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+966500000000"
            className="flex items-center gap-2 text-sm text-[hsl(40_15%_85%)] hover:text-[hsl(40_70%_60%)] transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr">+966 50 000 0000</span>
          </a>
          <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] hover:opacity-90 font-semibold">
            <Link to="/contact">سجل اهتمامك</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 rounded-lg border gold-border text-[hsl(40_30%_95%)] flex items-center justify-center"
          aria-label="القائمة"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[hsl(220_30%_7%)] border-t border-[hsl(40_30%_25%/0.2)]">
          <div className="container mx-auto py-4 flex flex-col gap-1">
            {navItems.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.to === "/"}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-medium ${
                    isActive
                      ? "bg-[hsl(40_70%_55%/0.1)] text-[hsl(40_70%_60%)]"
                      : "text-[hsl(40_15%_85%)]"
                  }`
                }
              >
                {it.label}
              </NavLink>
            ))}
            <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] mt-2 font-semibold">
              <Link to="/contact">سجل اهتمامك</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteNavbar;
